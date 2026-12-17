import axios from 'axios';
import { getZohoAccessToken } from './zohoAuth.service.js';

/**
 * Create a Partner Organization (Account) in Zoho CRM
 */
export const createZohoAccount = async (universityData) => {
  try {
    const token = await getZohoAccessToken();
    const baseUrl = process.env.ZOHO_API_URL || process.env.ZOHO_API_DOMAIN || 'https://www.zohoapis.com';
    const url = `${baseUrl}/crm/v3/Accounts`;

    const payload = {
      data: [
        {
          Account_Name: universityData.name,
          Website: universityData.website || '',
          Billing_City: universityData.city || 'Istanbul',
          Billing_Country: universityData.country || 'Turkey',
          Description: `Partner University registered on Spearhead Study Abroad Platform.\nType: ${universityData.type || 'Public'}\nRanking: #${universityData.ranking || 'N/A'}\nDescription: ${universityData.description || 'Added via Spearhead Admin Portal'}`
        }
      ]
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = response.data?.data?.[0];
    if (result && (result.code === 'SUCCESS' || result.status === 'success')) {
      const accountId = result.details?.id;
      console.log(`✅ Synced University "${universityData.name}" to Zoho Partner Organizations! ID: ${accountId}`);
      return {
        success: true,
        zohoAccountId: accountId,
        accountId: accountId
      };
    }

    console.warn('⚠️ Zoho Accounts API returned non-success response:', response.data);
    return { success: false, error: response.data, accountId: null };
  } catch (error) {
    console.error('[Zoho Account Sync Warning]:', error.response?.data || error.message);
    return { success: false, error: error.response?.data || error.message, accountId: null };
  }
};

// Alias so both import names work seamlessly
export const createPartnerOrganizationInZoho = createZohoAccount;

export default {
  createZohoAccount,
  createPartnerOrganizationInZoho
};
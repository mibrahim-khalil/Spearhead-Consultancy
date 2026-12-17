import axios from 'axios';
import { getZohoAccessToken } from './zohoAuth.service.js';

/**
 * Create a Lead in Zoho CRM
 */
export const createZohoLead = async (leadData) => {
  const token = await getZohoAccessToken();
  const url = `${process.env.ZOHO_API_URL}/crm/v3/Leads`;

  const payload = {
    data: [
      {
        First_Name: leadData.firstName || '',
        Last_Name: leadData.lastName || 'Inquiry Lead',
        Email: leadData.email,
        Phone: leadData.phone || '',
        Lead_Source: 'Spearhead Platform Inbound',
        Description: `Degree: ${leadData.intendedDegree || 'N/A'}, Discipline: ${leadData.preferredDiscipline || 'N/A'}, Country: ${leadData.countryOfInterest || 'Turkey'}. Note: ${leadData.message || 'Consultation request'}`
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
  if (result && result.code === 'SUCCESS') {
    return {
      success: true,
      zohoLeadId: result.details.id
    };
  }

  throw new Error(`Zoho Lead creation failed: ${JSON.stringify(response.data)}`);
};

// Backwards-compatible alias
export const syncLeadToZoho = createZohoLead;

/**
 * Fetch a Lead from Zoho CRM by ID
 */
export const getZohoLeadById = async (zohoLeadId) => {
  const token = await getZohoAccessToken();
  const url = `${process.env.ZOHO_API_URL}/crm/v3/Leads/${zohoLeadId}`;

  const response = await axios.get(url, {
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`
    }
  });

  return response.data?.data?.[0];
};
import axios from 'axios';
import { getZohoAccessToken } from './zohoAuth.service.js';

const ZOHO_API_URL = process.env.ZOHO_API_URL || 'https://www.zohoapis.com';

/**
 * Create or sync a Student as a Contact in Zoho CRM (UR-ST-09)
 */
export const createZohoContact = async (userData) => {
  try {
    const token = await getZohoAccessToken();

    const names = (userData.name || '').trim().split(' ');
    const firstName = names.length > 1 ? names.slice(0, -1).join(' ') : 'Student';
    const lastName = names[names.length - 1] || 'Applicant';

    const payload = {
      data: [
        {
          First_Name: firstName,
          Last_Name: lastName,
          Email: userData.email,
          Phone: userData.phone || '',
          Lead_Source: 'Web Self-Service Portal',
          Description: `Registered student account on Spearhead Portal.`,
        },
      ],
    };

    const res = await axios.post(`${ZOHO_API_URL}/crm/v3/Contacts`, payload, {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const contactId = res.data?.data?.[0]?.details?.id;
    return { success: true, zohoContactId: contactId };
  } catch (error) {
    console.warn('[Zoho Contact Sync Notice]:', error.response?.data || error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Update an existing Student Contact in Zoho CRM
 */
export const updateZohoContact = async (zohoContactId, updateData) => {
  try {
    if (!zohoContactId) return null;
    const token = await getZohoAccessToken();

    const payload = {
      data: [
        {
          id: zohoContactId,
          ...updateData,
        },
      ],
    };

    const res = await axios.put(`${ZOHO_API_URL}/crm/v3/Contacts`, payload, {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return res.data;
  } catch (error) {
    console.warn('[Zoho Contact Update Notice]:', error.response?.data || error.message);
    return null;
  }
};

/**
 * Add a secure Document access link note to a Student Contact (UR-ST-10, UR-ST-12)
 */
export const addDocumentNoteToZohoContact = async (zohoContactId, noteTitle, noteContent) => {
  try {
    if (!zohoContactId) {
      console.warn('No Zoho Contact ID provided for document note.');
      return null;
    }

    const token = await getZohoAccessToken();

    const payload = {
      data: [
        {
          Note_Title: noteTitle,
          Note_Content: noteContent,
          Parent_Id: zohoContactId,
          $se_module: 'Contacts',
        },
      ],
    };

    const res = await axios.post(`${ZOHO_API_URL}/crm/v3/Notes`, payload, {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return res.data;
  } catch (error) {
    console.warn('[Zoho Contact Note Sync Notice]:', error.response?.data || error.message);
    return null;
  }
};

export default {
  createZohoContact,
  updateZohoContact,
  addDocumentNoteToZohoContact,
};
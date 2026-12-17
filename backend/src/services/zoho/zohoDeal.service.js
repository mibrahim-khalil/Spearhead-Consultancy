import axios from 'axios';
import { getZohoAccessToken } from './zohoAuth.service.js';

const ZOHO_API_URL = process.env.ZOHO_API_URL || 'https://www.zohoapis.com';

/**
 * Stage mapping aligning Platform workflow with Zoho CRM Deal Pipeline
 */
export const STAGE_MAPPINGS = {
  // Step 1 & 2: Documents & Review
  'Submitted': 'Applications Submitted',
  'Documents Under Review': 'Applications Submitted',
  'Under Review': 'Shortlisting',

  // Step 3: Offer Applied (Submitted to Uni)
  'Offer Applied': 'Shortlisting',
  'Forwarded to University': 'Shortlisting',

  // Step 4: Offer Received
  'Offer Made': 'Conditional Offer',
  'Offer Received': 'Conditional Offer',

  // Step 5: SWIFT Deposit
  'SWIFT Deposit Pending': 'Conditional Offer',
  'SWIFT Deposit Paid': 'Offer Received',
  'Accepted': 'Offer Received',

  // Step 6: Visa Applied
  'Visa Applied': 'Visa Processing',

  // Step 7A: Visa Approved -> Register at Uni
  'Visa Approved': 'Visa Processing',
  'Enrolled': 'Enrolled', // Registered at Uni (Case Won)

  // Step 7B: Visa Rejected -> Refund Flow
  'Visa Rejected': 'Closed Lost',
  'Refund Applied': 'Closed Lost',
  'Refund Received': 'Closed Lost',
  'Completed (Refunded)': 'Closed Lost',
  'Rejected': 'Closed Lost',
};

/**
 * Create a new Placement Case (Deal) in Zoho CRM under the Student Placement pipeline
 */
export const createZohoDeal = async ({
  studentName,
  programName,
  universityName,
  intake,
  amount,
  contactId,
  accountId,
}) => {
  try {
    const token = await getZohoAccessToken();

    // Closing date default: 3 months from now
    const closingDate = new Date();
    closingDate.setMonth(closingDate.getMonth() + 3);
    const formattedClosingDate = closingDate.toISOString().split('T')[0];

    const dealPayload = {
      Deal_Name: `${studentName || 'Student'} - ${programName || 'Program'}`,
      Pipeline: 'Student Placement',
      Stage: 'Applications Submitted',
      Closing_Date: formattedClosingDate,
      Amount: Number(amount) || 4500,
      Description: `Placement application for ${programName} at ${universityName}. Intake: ${intake || 'Fall 2025'}.`,
    };

    if (contactId) {
      dealPayload.Contact_Name = { id: contactId };
    }

    if (accountId) {
      dealPayload.Account_Name = { id: accountId };
    }

    const res = await axios.post(
      `${ZOHO_API_URL}/crm/v3/Deals`,
      { data: [dealPayload] },
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const dealId = res.data?.data?.[0]?.details?.id;
    return { success: true, zohoDealId: dealId };
  } catch (error) {
    console.warn('[Zoho Deal Creation Warning]:', error.response?.data || error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Update Deal Stage when staff or student advances through workflow
 */
export const updateZohoDealStage = async (zohoDealId, platformStage) => {
  try {
    if (!zohoDealId) return null;
    const token = await getZohoAccessToken();

    const crmStage = STAGE_MAPPINGS[platformStage] || 'Shortlisting';

    const payload = {
      data: [
        {
          id: zohoDealId,
          Stage: crmStage,
        },
      ],
    };

    const res = await axios.put(`${ZOHO_API_URL}/crm/v3/Deals`, payload, {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return res.data;
  } catch (error) {
    console.warn('[Zoho Deal Stage Update Warning]:', error.response?.data || error.message);
    return null;
  }
};

/**
 * Push an activity note to the Zoho CRM Deal
 */
export const addNoteToZohoDeal = async (zohoDealId, title, content) => {
  try {
    if (!zohoDealId) return null;
    const token = await getZohoAccessToken();

    const payload = {
      data: [
        {
          Note_Title: title,
          Note_Content: content,
          se_module: 'Deals',
          Parent_Id: zohoDealId,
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
    console.warn('[Zoho Deal Note Sync Warning]:', error.response?.data || error.message);
    return null;
  }
};

export default {
  createZohoDeal,
  updateZohoDealStage,
  addNoteToZohoDeal,
  STAGE_MAPPINGS,
};
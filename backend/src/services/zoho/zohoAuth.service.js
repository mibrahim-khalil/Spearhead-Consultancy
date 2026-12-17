import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

// In-memory cache for access token
let cachedAccessToken = null;
let tokenExpiryTime = null;

/**
 * Get a valid Zoho CRM OAuth Access Token.
 * Automatically refreshes the token using the refresh token if expired.
 * @returns {Promise<string>} Valid access token
 */
export const getAccessToken = async () => {
  const now = Date.now();

  // If token is still valid (with 60-second safety margin), return cached token
  if (cachedAccessToken && tokenExpiryTime && now < tokenExpiryTime - 60000) {
    return cachedAccessToken;
  }

  try {
    const clientId = process.env.ZOHO_CLIENT_ID;
    const clientSecret = process.env.ZOHO_CLIENT_SECRET;
    const refreshToken = process.env.ZOHO_REFRESH_TOKEN;
    const accountsUrl = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.com';

    if (!clientId || !clientSecret || !refreshToken) {
      throw new Error('Missing Zoho OAuth credentials in environment variables.');
    }

    const tokenUrl = `${accountsUrl}/oauth/v2/token?refresh_token=${refreshToken}&client_id=${clientId}&client_secret=${clientSecret}&grant_type=refresh_token`;

    console.log('[Zoho Auth] Requesting new access token using refresh token...');
    const response = await axios.post(tokenUrl);

    if (response.data && response.data.access_token) {
      cachedAccessToken = response.data.access_token;
      // expires_in is in seconds, convert to milliseconds
      const expiresInMs = (response.data.expires_in || 3600) * 1000;
      tokenExpiryTime = now + expiresInMs;

      console.log(`[Zoho Auth] Fresh access token acquired. Valid for ${response.data.expires_in} seconds.`);
      return cachedAccessToken;
    } else {
      console.error('[Zoho Auth Error response]:', response.data);
      throw new Error(response.data.error || 'Failed to refresh Zoho access token.');
    }
  } catch (error) {
    console.error('[Zoho Auth Error]:', error.response?.data || error.message);
    throw error;
  }
};

// Aliases so ANY service importing any variation will work:
export const getValidAccessToken = getAccessToken;
export const getZohoAccessToken = getAccessToken;
export const refreshAccessToken = getAccessToken;

export default {
  getAccessToken,
  getValidAccessToken,
  getZohoAccessToken,
  refreshAccessToken
};
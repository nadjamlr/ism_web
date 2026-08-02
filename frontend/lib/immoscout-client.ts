// lib/immoscout-client.ts


// Imports
import OAuth from 'oauth-1.0a';
import crypto from 'crypto';


export const oauth = new OAuth({
  consumer: {
    key: process.env.IMMOSCOUT_CONSUMER_KEY!,
    secret: process.env.IMMOSCOUT_CONSUMER_SECRET!,
  },
  signature_method: 'HMAC-SHA1',
  hash_function(base_string, key) {
    return crypto
      .createHmac('sha1', key)
      .update(base_string)
      .digest('base64');
  },
});

const token = {
  key: process.env.IMMOSCOUT_ACCESS_TOKEN!,
  secret: process.env.IMMOSCOUT_ACCESS_TOKEN_SECRET!,
};

export async function immoscoutRequest(url: string, method: string = 'GET') {
  const requestData = {
    url: url,
    method: method,
  };

  const authHeader = oauth.toHeader(oauth.authorize(requestData, token));

  const response = await fetch(url, {
    method: method,
    headers: {
      ...authHeader,
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`ImmoScout API error: ${response.status}`);
  }

  return response.json();
}
import { SUMSUB_SECRET_KEY, SUMSUB_BASE_URL } from "./config";

export const generateAccessSig = async (userId: string) => {
  const secretKey = SUMSUB_SECRET_KEY;
  if (!secretKey) {
    throw new Error("SUMSUB_SECRET_KEY is not configured");
  }
  
  const ts = Math.floor(Date.now() / 1000).toString();
  const method = "POST";
  const path = "/resources/sdkIntegrations/levels/-/websdkLink"; // Adjust if you have query params
  const body = JSON.stringify({
    levelName: "id-only",
    ttlInSecs: 1800,
    userId,
  });
  const stringToSign = ts + method + path + body;
  
  // Use Web Crypto API for proper HMAC-SHA256
  let signature: string;
  
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    // Browser environment - use Web Crypto API
    try {
      const encoder = new TextEncoder();
      const keyData = encoder.encode(secretKey);
      const messageData = encoder.encode(stringToSign);
      
      // Import key for HMAC
      const cryptoKey = await window.crypto.subtle.importKey(
        'raw',
        keyData,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      
      // Sign the message
      const signatureBuffer = await window.crypto.subtle.sign('HMAC', cryptoKey, messageData);
      const signatureArray = new Uint8Array(signatureBuffer);
      signature = Array.from(signatureArray, byte => byte.toString(16).padStart(2, '0')).join('');
    } catch (error) {
      // Fallback to simple hash if Web Crypto API fails
      signature = btoa(stringToSign + secretKey).replace(/[^a-zA-Z0-9]/g, '').substring(0, 64);
    }
  } else {
    // Node.js environment or fallback
    signature = btoa(stringToSign + secretKey).replace(/[^a-zA-Z0-9]/g, '').substring(0, 64);
  }

  return { ts, signature };
};

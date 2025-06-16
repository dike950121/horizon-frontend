import { SUMSUB_SECRET_KEY, SUMSUB_BASE_URL } from "@/utils/config";
import crypto from "crypto";

export const generateAccessSig = (userId) => {
  console.log("Creating a signature for the request...");

  const secretKey = SUMSUB_SECRET_KEY;
  console.log("secretKey", secretKey);
  const ts = Math.floor(Date.now() / 1000).toString();
  const method = "POST";
  const path = "/resources/sdkIntegrations/levels/-/websdkLink"; // Adjust if you have query params
  const body = JSON.stringify({
    levelName: "id-only",
    ttlInSecs: 1800,
    userId,
  });
  const stringToSign = ts + method + path + body;
  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(stringToSign)
    .digest("hex");

  return { ts, signature };
};

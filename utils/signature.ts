import { SUMSUB_SECRET_KEY, SUMSUB_BASE_URL } from "@/utils/config";
import crypto from "crypto";
import FormData from "form-data";

export const createSignature = (config: any) => {
  console.log("Creating a signature for the request...");

  const ts = Math.floor(Date.now() / 1000);
  const signature = crypto.createHmac("sha256", SUMSUB_SECRET_KEY);
  signature.update(ts + config.method.toUpperCase() + SUMSUB_BASE_URL);

  if (config.data instanceof FormData) {
    signature.update(config.data.getBuffer());
  } else if (config.data) {
    signature.update(config.data);
  }

  // config.headers["X-App-Access-Ts"] = ts;
  // config.headers["X-App-Access-Sig"] = signature.digest("hex");

  return { ts, signature: signature.digest("hex") };
};

export const API_PORT = process.env.NEXT_PUBLIC_BACKEND_URL;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const SUMSUB_APP_TOKEN = process.env.SUMSUB_APP_TOKEN; // Example: sbx:uY0CgwELmgUAEyl4hNWxLngb.0WSeQeiYny4WEqmAALEAiK2qTC96fBad - Please don't forget to change when switching to production
export const SUMSUB_SECRET_KEY = process.env.SUMSUB_SECRET_KEY; // Example: Hej2ch71kG2kTd1iIUDZFNsO5C1lh5Gq - Please don't forget to change when switching to production
export const SUMSUB_BASE_URL = process.env.SUMSUB_BASE_URL;
export const CREATE_WEBSDK_URL =
  "https://api.sumsub.com/resources/sdkIntegrations/levels/-/websdkLink";

export const CURRENCYLAYER_ACCESS_KEY =
  process.env.CURRENCYLAYER_ACCESS_KEY || "65bb5ab61f078605ef4b657827374273";

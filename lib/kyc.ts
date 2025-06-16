import { axiosInstance } from "@/utils/api";
import { CREATE_WEBSDK_URL, SUMSUB_APP_TOKEN } from "@/utils/config";

export const getKycUrl = async () => {
  try {
    const data = await fetch(CREATE_WEBSDK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-app-token": SUMSUB_APP_TOKEN,
        "x-app-access-ts": "",
        "x-app-access-sig": "",
      },
    });
    const response = await data.json();
    return response;
  } catch (error) {
    console.error(error);
  }
};

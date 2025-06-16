import { axiosInstance } from "@/utils/api";
import { getAuthHeader } from "@/utils/api";

export const getKycUrl = async (userId) => {
  try {
    const response = await fetch("/api/kyc/createlink", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(await getAuthHeader()),
      },
      body: JSON.stringify({
        userId,
      }),
    });
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error getting KYC URL:", error);
    throw error;
  }
};

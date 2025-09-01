import { axiosInstance } from "@/utils/api";
import { getAuthHeader } from "@/utils/api";

export const getKycUrl = async (userId) => {
  try {
    // Get auth header
    const authHeader = await getAuthHeader();
    
    if (!authHeader.Authorization) {
      throw new Error("Authentication required. Please log in again.");
    }

    const response = await fetch("/api/kyc/createlink", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeader,
      },
      body: JSON.stringify({
        userId,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Authentication expired. Please log in again.");
      }
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create KYC link");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

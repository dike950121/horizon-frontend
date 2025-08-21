import { axiosInstance } from "@/utils/api";
import { getAuthHeader } from "@/utils/api";

export const getKycUrl = async (userId) => {
  try {
    console.log("🚀 [KYC-CREATELINK] Starting KYC link creation for user:", userId);
    
    // Get auth header
    console.log("🔐 [KYC-CREATELINK] Getting authentication header...");
    const authHeader = await getAuthHeader();
    
    if (!authHeader.Authorization) {
      console.error("❌ [KYC-CREATELINK] No authentication header available");
      throw new Error("Authentication required. Please log in again.");
    }

    console.log("✅ [KYC-CREATELINK] Authentication header obtained, making API request...");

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

    console.log("📡 [KYC-CREATELINK] API response received:", {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok
    });

    if (!response.ok) {
      if (response.status === 401) {
        console.error("❌ [KYC-CREATELINK] Authentication failed (401)");
        throw new Error("Authentication expired. Please log in again.");
      }
      const errorData = await response.json();
      console.error("❌ [KYC-CREATELINK] API error:", errorData);
      throw new Error(errorData.error || "Failed to create KYC link");
    }

    const data = await response.json();
    console.log("✅ [KYC-CREATELINK] KYC link created successfully:", data);
    return data;
  } catch (error) {
    console.error("💥 [KYC-CREATELINK] Error creating KYC link:", error);
    throw error;
  }
};

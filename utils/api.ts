import axios from "axios";
import { setStorage } from "./storage";
import { refreshToken, supabase } from "@/lib/supabase/supabaseClient";

export const getAuthHeader = async () => {
  const token = await refreshToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const axiosInstance = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  baseURL: "http://localhost:3000/api",
  headers: {
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    if (typeof window !== "undefined") {
      // const token = localStorage.getItem("authToken");
      const token = await getAuthHeader();
      if (token) {
        config.headers["Authorization"] = token.Authorization;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized access. Redirecting to login...");
    }
    return Promise.reject(error);
  },
);

export const uploadKycDocument = async (file: File, documentType: string) => {
  try {
    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      throw new Error(
        "Invalid file type. Only JPG, PNG, and PDF files are allowed",
      );
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error("File size should not exceed 5MB");
    }

    const formData = new FormData();
    formData.append("files", file);
    formData.append("documentType", documentType);

    const response = await fetch("/api/kyc/upload", {
      method: "POST",
      headers: {
        ...(await getAuthHeader()),
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to upload document");
    }

    return data;
  } catch (error) {
    console.error("Error uploading document:", error);
    throw error;
  }
};

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials extends LoginCredentials {
  email: string;
  password: string;
}

export const login = async (credentials: LoginCredentials) => {
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Login failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const register = async (credentials: RegisterCredentials) => {
  console.log("🚀 [REGISTRATION] Starting registration process...");
  console.log("📝 [REGISTRATION] Credentials received:", { 
    email: credentials.email, 
    passwordLength: credentials.password?.length || 0 
  });

  try {
    console.log("🔗 [REGISTRATION] Attempting to create Supabase user...");
    
    // Use Supabase directly instead of non-existent API route
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    });

    if (error) {
      console.error("❌ [REGISTRATION] Supabase signup error:", error);
      throw new Error(error.message || "Registration failed");
    }

    if (data.user) {
      console.log("✅ [REGISTRATION] User created successfully:", {
        userId: data.user.id,
        email: data.user.email,
        emailConfirmed: data.user.email_confirmed_at
      });
    }

    if (data.session) {
      console.log("🔑 [REGISTRATION] Session created:", {
        accessToken: data.session.access_token ? "Present" : "Missing",
        refreshToken: data.session.refresh_token ? "Present" : "Missing"
      });
    }

    console.log("📧 [REGISTRATION] Email confirmation sent to:", credentials.email);
    
    return {
      success: true,
      user: data.user,
      session: data.session,
      message: "Registration successful! Please check your email to confirm your account."
    };

  } catch (error) {
    console.error("💥 [REGISTRATION] Critical error:", error);
    console.error("📚 [REGISTRATION] Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack?.split('\n').slice(0, 3).join('\n')
    });
    throw error;
  }
};

export const handleSignupCallback = async (callbackUrl: string) => {
  try {
    // Parse the callback URL to get the token
    const url = new URL(callbackUrl);
    const token = url.searchParams.get("token");

    if (!token) {
      throw new Error("No token found in callback URL");
    }

    // Get the session
    const { data: sessionData, error: sessionError } =
      await supabase.auth.verifyOtp({
        token_hash: token,
        type: "email",
      });

    if (sessionError) {
      throw sessionError;
    }

    // Store the tokens
    if (sessionData.session) {
      setStorage("access_token", sessionData.session.access_token);
      setStorage("refresh_token", sessionData.session.refresh_token);
    }

    return {
      user: sessionData.user,
      session: sessionData.session,
    };
  } catch (error) {
    console.error("Error handling signup callback:", error);
    throw error;
  }
};

// Utility function to make external API calls through our proxy
export const fetchExternalAPI = async (url: string, options: RequestInit = {}) => {
  try {
    const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;
    const response = await fetch(proxyUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching external API:', error);
    throw error;
  }
};

// Utility function for countries API with fallback
export const fetchCountryData = async (countryName: string) => {
  try {
    const data = await fetchExternalAPI(`https://restcountries.com/v3.1/name/${countryName}`);
    return data;
  } catch (error) {
    console.warn(`Failed to fetch country data for ${countryName}:`, error);
    return null;
  }
};

// Utility function for currency API with fallback
export const fetchCurrencyRates = async (apiKey: string) => {
  try {
    const data = await fetchExternalAPI(`https://api.currencylayer.com/live?access_key=${apiKey}`);
    return data;
  } catch (error) {
    console.warn('Failed to fetch currency rates:', error);
    return null;
  }
};

export { axiosInstance };

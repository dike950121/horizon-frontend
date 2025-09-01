import axios from "axios";
import { setStorage } from "./storage";
import { supabase } from "@/lib/supabase/supabaseClient";

export const getAuthHeader = async () => {
  try {
    // Get the current session from Supabase
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error) {
      return {};
    }
    
    if (!session) {
      return {};
    }
    
    if (!session.access_token) {
      return {};
    }
    
    // Return the access token in the correct format
    return { Authorization: `Bearer ${session.access_token}` };
  } catch (error) {
    return {};
  }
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
      const authHeader = await getAuthHeader();
      if (authHeader.Authorization) {
        config.headers["Authorization"] = authHeader.Authorization;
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

    // Get auth header
    const authHeader = await getAuthHeader();
    
    if (!authHeader.Authorization) {
      throw new Error("Authentication required. Please log in again.");
    }

    const response = await fetch("/api/kyc/upload", {
      method: "POST",
      headers: {
        ...authHeader,
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Authentication expired. Please log in again.");
      }
      throw new Error(data.error || "Failed to upload document");
    }

    return data;
  } catch (error) {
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
    throw error;
  }
};

export const register = async (credentials: RegisterCredentials) => {
  try {
    // Use Supabase directly instead of non-existent API route
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    });

    if (error) {
      throw new Error(error.message || "Registration failed");
    }
    
    return {
      success: true,
      user: data.user,
      session: data.session,
      message: "Registration successful! Please check your email to confirm your account."
    };

  } catch (error) {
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
    throw error;
  }
};

// Utility function for countries API with fallback
export const fetchCountryData = async (countryName: string) => {
  try {
    const data = await fetchExternalAPI(`https://restcountries.com/v3.1/name/${countryName}`);
        return data;
  } catch (error) {
    return null;
  }
};

// Utility function for currency API with fallback
export const fetchCurrencyRates = async (apiKey: string) => {
  try {
    const data = await fetchExternalAPI(`https://api.currencylayer.com/live?access_key=${apiKey}`);
    return data;
  } catch (error) {
    return null;
  }
};

// Function to fetch existing KYC documents for a user
export const fetchExistingKycDocuments = async () => {
  try {
    // Get auth header
    const authHeader = await getAuthHeader();
    
    if (!authHeader.Authorization) {
      throw new Error("Authentication required. Please log in again.");
    }

    const response = await fetch("/api/kyc/documents", {
      method: "GET",
      headers: {
        ...authHeader,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Authentication expired. Please log in again.");
      }
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to fetch KYC documents");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

export { axiosInstance };

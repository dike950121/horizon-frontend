import { getStorage, setStorage } from "./storage";
import { supabase } from "@/lib/supabase/supabaseClient";

const getAuthHeader = () => {
  const token = getStorage("access_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const uploadKycDocument = async (file: File, documentType: string) => {
  try {
    const formData = new FormData();
    formData.append("files", file);
    formData.append("documentType", documentType);

    const response = await fetch("/api/kyc/upload", {
      method: "POST",
      headers: {
        ...getAuthHeader(),
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to upload document");
    }

    return await response.json();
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
  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error?.error || "Registration failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Registration error:", error);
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

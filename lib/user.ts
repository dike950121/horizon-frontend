import { supabase, supabaseAdmin } from "./supabase/supabaseClient";

// Cache for user data to prevent multiple API calls
const userCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 30000; // 30 seconds

export const getUser = async (email: string) => {
  try {
    // Check cache first
    const cached = userCache.get(email);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
    
    // First try with all columns, then fallback if some columns don't exist
    let data, error;
    
    try {
      const result = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();
      data = result.data;
      error = result.error;
    } catch (schemaError) {
      // Fallback to essential columns only
      const result = await supabase
        .from("users")
        .select("id, email, role, created_at, updated_at")
        .eq("email", email)
        .single();
      data = result.data;
      error = result.error;
      
      // Add default values for missing columns
      if (data) {
        data.status = data.status || 'active';
        data.kyc_status = data.kyc_status || 'unverified';
      }
    }

    if (error) {
      // Check for specific error types
      if (error.code === 'PGRST116') {
        // Table doesn't exist
      } else if (error.code === 'PGRST301') {
        // No permission
      } else if (error.code === 'PGRST200') {
        // No rows returned
      }
      
      return null;
    }

    if (!data) {
      return null;
    }

    // Cache the successful result
    userCache.set(email, { data, timestamp: Date.now() });

    return data;
  } catch (error: any) {
    return null;
  }
};

export interface User {
  id: string;
  email: string;
  status: "active" | "blocked";
  kyc_status: "unverified" | "pending" | "verified" | "rejected";
  role: string;
  created_at: string;
}

export const getUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase
    .from("users")
    .select("id, email, status, kyc_status, role, created_at")
    .eq("role", "user")
    .order("created_at", { ascending: false });

  if (error) {
    return [];
  }

  return data || [];
};

export const updateUserStatus = async (
  userId: string,
  status: "active" | "blocked",
): Promise<boolean> => {
  const { error } = await supabase
    .from("users")
    .update({ status })
    .eq("id", userId);

  if (error) {
    return false;
  }

  return true;
};

export const deleteUser = async (userId: string): Promise<boolean> => {
  const { error } = await supabase.from("users").delete().eq("id", userId);

  if (error) {
    return false;
  }

  return true;
};

export type KYCStatus = "unverified" | "pending" | "verified" | "rejected";

export const getKYCUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase
    .from("users")
    .select("id, email, status, kyc_status, role, created_at")
    .eq("role", "user");

  if (error) {
    return [];
  }
  return data || [];
};

export const updateUserKYCStatus = async (
  userId: string,
  kyc_status: KYCStatus,
): Promise<boolean> => {
  const { error } = await supabase
    .from("users")
    .update({ kyc_status })
    .eq("id", userId);

  if (error) {
    return false;
  }
  return true;
};

export interface CreateUserData {
  email: string;
  password: string;
}

export const createUser = async (userData: CreateUserData): Promise<{ success: boolean; error?: string; user?: any }> => {
  try {
    // Check if supabaseAdmin is available
    if (!supabaseAdmin) {
      return { success: false, error: "Admin operations not available. Missing service role key." };
    }

    // First, create the user in Supabase Auth
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: userData.email,
      password: userData.password,
      email_confirm: true, // Auto-confirm email
    });

    if (authError) {
      return { success: false, error: authError.message };
    }

    if (!authData.user) {
      return { success: false, error: "Failed to create user" };
    }

    // Then, insert the user into the users table
    const { data: dbUserData, error: userError } = await supabase
      .from("users")
      .insert([
        {
          id: authData.user.id,
          email: userData.email,
          status: "active",
          kyc_status: "unverified",
          role: "user",
        },
      ])
      .select()
      .single();

    if (userError) {
      // If user table insertion fails, we should clean up the auth user
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      return { success: false, error: userError.message };
    }

    return { success: true, user: dbUserData };
  } catch (error) {
    return { success: false, error: "An unexpected error occurred" };
  }
};

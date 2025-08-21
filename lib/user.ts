import { supabase, supabaseAdmin } from "./supabase/supabaseClient";

// Cache for user data to prevent multiple API calls
const userCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 30000; // 30 seconds

export const getUser = async (email: string) => {
  try {
    // Check cache first
    const cached = userCache.get(email);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      console.log("🔍 [USER] Using cached user data for email:", email);
      return cached.data;
    }

    console.log("🔍 [USER] Fetching user data for email:", email);
    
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
      console.warn("⚠️ [USER] Full schema query failed, trying minimal query:", schemaError);
      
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
        console.log("⚡ [USER] Using fallback defaults for missing columns");
      }
    }

    if (error) {
      console.error("❌ [USER] Database query error:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
        table: "users",
        email: email,
        query: `SELECT * FROM users WHERE email = '${email}'`
      });
      
      // Check for specific error types
      if (error.code === 'PGRST116') {
        console.error("🚨 [USER] CRITICAL: 'users' table does not exist in database!");
      } else if (error.code === 'PGRST301') {
        console.error("🚨 [USER] CRITICAL: No permission to access 'users' table!");
      } else if (error.code === 'PGRST200') {
        console.error("🚨 [USER] CRITICAL: No rows returned - user not found in database!");
      }
      
      return null;
    }

    if (!data) {
      console.warn("⚠️ [USER] No user data returned for email:", email);
      return null;
    }

    console.log("✅ [USER] User data retrieved successfully:", {
      id: data.id,
      email: data.email,
      status: data.status,
      role: data.role,
      kyc_status: data.kyc_status
    });

    // Cache the successful result
    userCache.set(email, { data, timestamp: Date.now() });

    return data;
  } catch (error: any) {
    console.error("💥 [USER] Unexpected error in getUser:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      email: email
    });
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
    console.error("Error fetching users:", error);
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
    console.error("Error updating user status:", error);
    return false;
  }

  return true;
};

export const deleteUser = async (userId: string): Promise<boolean> => {
  const { error } = await supabase.from("users").delete().eq("id", userId);

  if (error) {
    console.error("Error deleting user:", error);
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
    console.error("Error fetching KYC users:", error);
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
    console.error("Error updating user KYC status:", error);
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
      console.error("Error creating user in auth:", authError);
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
      console.error("Error inserting user into users table:", userError);
      // If user table insertion fails, we should clean up the auth user
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      return { success: false, error: userError.message };
    }

    return { success: true, user: dbUserData };
  } catch (error) {
    console.error("Error creating user:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
};

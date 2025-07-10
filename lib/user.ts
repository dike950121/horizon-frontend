import { supabase, supabaseAdmin } from "./supabase/supabaseClient";

export const getUser = async (email: string) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  // console.error(error, data);

  if (error || !data) {
    return null;
  }

  return data;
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

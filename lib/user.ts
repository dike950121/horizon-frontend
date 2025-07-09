import { supabase } from "./supabase/supabaseClient";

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

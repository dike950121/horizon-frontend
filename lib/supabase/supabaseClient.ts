import { createClient } from "@supabase/supabase-js";

import { onSignOut } from "../auth";
import { API_PORT } from "@/utils/config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey =
  process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

if (!supabaseServiceRoleKey) {
  console.warn("Missing Supabase service role key. Admin operations may not work.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export const supabaseAdmin = supabaseServiceRoleKey 
  ? createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
    })
  : null;

/**
 * Refreshes the access token using the refresh token stored in local storage.
 *
 * @returns {Promise<any>}
 */
export async function refreshToken(): Promise<any> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token: session.refresh_token,
    });

    if (error) {
      console.error("Error refreshing token:", error);
      onSignOut();
    }
  } else {
    console.error("No refresh token found");
    onSignOut();
  }
  return session?.access_token || "";
}

let adminInitRunning = false; // ✅ Add flag to prevent multiple calls

interface SupabaseUser {
  id: string;
  email?: string;
  role?: string;
  status?: string;
}

export async function ensureDefaultAdminOnServer() {
  if (adminInitRunning) {
    console.log("Admin initialization already running, skipping...");
    return;
  }
  
  adminInitRunning = true;
  console.log("Ensuring default admin on server");
  
  try {
    if (!supabaseAdmin) {
      console.warn("Admin client not available");
      return;
    }
    
    // Check if admin exists
    const { data: users, error } = await supabaseAdmin.auth.admin.listUsers();
    if (error) throw error;
    
    // ✅ Quick fix: Use 'any' type to resolve the error
    const adminExists = users?.users.find((u: any) => u.email === 'admin@admin.com');
    if (!adminExists) {
      await supabaseAdmin.auth.admin.createUser({
        email: 'admin@admin.com',
        password: '123456',
        email_confirm: true,
      });
      console.log("✅ Default admin created successfully");
    } else {
      console.log("✅ Admin already exists");
    }
  } catch (e) {
    console.error("❌ Admin init error:", e);
  } finally {
    adminInitRunning = false;
  }
}

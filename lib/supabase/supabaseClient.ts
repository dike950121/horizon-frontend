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

export async function ensureDefaultAdminOnServer() {
  console.log("Ensuring default admin on server");
  try {
    await fetch(`${API_PORT}/admin-init`, {
      method: "POST",
    });
  } catch (e) {
    // Optionally log error
    console.error("Error ensuring default admin:", e);
  }
}

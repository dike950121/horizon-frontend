import { createClient } from "@supabase/supabase-js";

import { onSignOut } from "../auth";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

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

import { createClient } from "@supabase/supabase-js";

import { onSignOut } from "../auth";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ? process.env.NEXT_PUBLIC_SUPABASE_URL : "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY : "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Refreshes the access token using the refresh token stored in local storage.
 *
 * @returns {Promise<void>}
 */
export async function refreshToken(): Promise<void> {
  const refreshToken = localStorage.getItem("refresh_token");

  if (refreshToken) {
    const { data, error } = await supabase.auth.refreshSession({ refresh_token: refreshToken });

    if (data?.session) {
      localStorage.setItem("access_token", data?.session?.access_token);
      localStorage.setItem("refresh_token", data?.session?.refresh_token);
    } else {
      console.error("Error refreshing token:", error);
      onSignOut();
    }
  } else {
    console.error("No refresh token found");
    onSignOut();
  }
}

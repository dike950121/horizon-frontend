import { createClient } from "@supabase/supabase-js";

import { onSignOut } from "../auth";
import { getStorage, setStorage } from "../../utils/storage";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? process.env.NEXT_PUBLIC_SUPABASE_URL
  : "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  : "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

/**
 * Refreshes the access token using the refresh token stored in local storage.
 *
 * @returns {Promise<any>}
 */
export async function refreshToken(): Promise<any> {
  let refreshToken = getStorage("refresh_token");
  let accessToken = getStorage("access_token");

  if (refreshToken) {
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (data?.session) {
      setStorage("access_token", data?.session?.access_token);
      setStorage("refresh_token", data?.session?.refresh_token);
      accessToken = data?.session?.access_token;
      refreshToken = data?.session?.refresh_token;
    } else {
      console.error("Error refreshing token:", error);
      onSignOut();
    }
  } else {
    console.error("No refresh token found");
    onSignOut();
  }
  return accessToken || "";
}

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

import { onToast } from "@/components/Toast";
import { supabase } from "./supabase/supabaseClient";
import { removeStorage } from "@/utils/storage";

export const googleSignIn = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ? process.env.NEXT_PUBLIC_SITE_URL : "http://localhost:3000"}/callback`,
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });
  if (error) {
    console.log(
      "Error signing in with Google using supabase client:",
      error.message,
    );
    onToast({
      type: "error",
      message: error?.message,
    });
  }

  return data;
};

export const signUpNewUser = async ({
  email,
  password,
  firstname,
  lastname,
}: any) => {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ? process.env.NEXT_PUBLIC_SITE_URL : "http://localhost:3000"}/callback`,
      data: {
        firstName: firstname,
        lastName: lastname,
      },
    },
  });

  // if (error) {
  //   console.log(
  //     "Error register with Password using supabase client:",
  //     error.message,
  //   );
  //   onToast({
  //     type: "error",
  //     message: error?.message,
  //   });
  // }
  return { data, error };
};

export const signInWithPassword = async ({ email, password }: any) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    console.log(
      "Error signing in with Password using supabase client:",
      error.message,
    );
    onToast({
      type: "error",
      message: error?.message,
    });
  }
  return data;
};

export const onSignOut = async () => {
  try {
    await supabase.auth.signOut();
    removeStorage("access_token");
    removeStorage("refresh_token");
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

export const onResetPasswordForEmail = async (email: string) => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ? process.env.NEXT_PUBLIC_SITE_URL : "http://localhost:3000"}/set-password`,
  });
  if (error) {
    console.log("Error reset password", error);
    onToast({
      type: "error",
      message: error?.message,
    });
    return false;
  }
  return true;
};

export const onSetPassword = async (password: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: password,
  });
  if (error) {
    console.log("Error reset password", error);
    onToast({
      type: "error",
      message: error?.message,
    });
    return false;
  } else {
    onToast({
      type: "success",
      message: "Your password has been successfully changed.",
    });
    return true;
  }
};

export const getAuthenticatedUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
  };
};

export const isAuthenticated = async () => {
  const user = await getAuthenticatedUser();
  return !!user;
};

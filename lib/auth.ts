import { onToast } from "@/components/Toast";
import { supabase } from "./supabase/supabaseClient";
import { clearStorage, removeStorage } from "@/utils/storage";
import { NextResponse } from "next/server";
import { SITE_URL } from "@/utils/config";

export const googleSignIn = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${SITE_URL}/callback`,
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

export const signUpNewUser = async ({ email, password }: any) => {
  try {
    const { data: existingUser } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (existingUser) {
      onToast({
        type: "error",
        message: "User already exists",
      });
      return null;
    }

    // Create user in database
    const { data: newUser, error: newUserError } = await supabase
      .from("users")
      .insert({ email })
      .select()
      .single();

    if (newUserError) {
      onToast({
        type: "error",
        message: "Error creating user",
      });
      return null;
    }

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        emailRedirectTo: `${SITE_URL}/callback`,
      },
    });

    if (error) {
      onToast({
        type: "error",
        message: error?.message,
      });
      return null;
    }
    return data;
  } catch (error) {
    console.log("Error signing up new user", error);
    onToast({
      type: "error",
      message: error?.message,
    });
    return null;
  }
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
    return null;
  }
  return data;
};

export const getSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.error(error.message);
      return { data: null, errorType: error.code };
    }

    return { data, errorType: null };
  } catch (error: any) {
    console.error(error.message);
    return { data: null, errorType: "error" };
  }
};

export const onSignOut = async (): Promise<void> => {
  clearStorage();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.log("Error signing out:", error.message);
    onToast({ type: "error", message: error?.message });
  }
  window.location.href = "/login";
};

export const onResetPasswordForEmail = async (email: string) => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${SITE_URL}/set-password`,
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

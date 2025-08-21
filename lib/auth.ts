import { onToast } from "@/components/Toast";
import { supabase } from "./supabase/supabaseClient";
import { clearStorage, removeStorage, setAuthStorage, clearAuthStorage } from "@/utils/storage";
import { NextResponse } from "next/server";
import { SITE_URL } from "@/utils/config";

/**
 * Test database connectivity and permissions
 * This function helps diagnose database-related issues
 */
export const testDatabaseConnection = async () => {
  try {
    console.log("🔍 [DB-TEST] Testing database connection...");
    
    // Test basic connection
    const { data: connectionTest, error: connectionError } = await supabase
      .from("users")
      .select("count")
      .limit(1);
    
    if (connectionError) {
      console.error("❌ [DB-TEST] Database connection failed:", {
        message: connectionError.message,
        code: connectionError.code,
        details: connectionError.details,
        hint: connectionError.hint
      });
      
      if (connectionError.code === 'PGRST116') {
        console.error("🚨 [DB-TEST] CRITICAL: 'users' table does not exist!");
        return {
          success: false,
          error: "Table 'users' does not exist in database",
          code: connectionError.code,
          details: connectionError.details
        };
      }
      
      if (connectionError.code === 'PGRST301') {
        console.error("🚨 [DB-TEST] CRITICAL: No permission to access database!");
        return {
          success: false,
          error: "No permission to access database",
          code: connectionError.code,
          details: connectionError.details
        };
      }
      
      return {
        success: false,
        error: connectionError.message,
        code: connectionError.code,
        details: connectionError.details
      };
    }
    
    console.log("✅ [DB-TEST] Database connection successful");
    
    // Test table structure - check required columns exist
    const requiredColumns = ['id', 'email', 'status', 'role', 'kyc_status', 'created_at'];
    const missingColumns = [];
    
    for (const column of requiredColumns) {
      try {
        const { error: columnError } = await supabase
          .from("users")
          .select(column)
          .limit(1);
        
        if (columnError && columnError.code === '42703') {
          missingColumns.push(column);
        }
      } catch (error) {
        missingColumns.push(column);
      }
    }
    
    if (missingColumns.length > 0) {
      console.error("❌ [DB-TEST] Missing required columns:", missingColumns);
      console.error("🔧 [DB-TEST] Run the SQL script: utils/sql/fix-users-table-schema.sql");
      return {
        success: false,
        error: `Missing required columns: ${missingColumns.join(', ')}`,
        code: '42703',
        details: 'Run the SQL migration script to add missing columns',
        missingColumns: missingColumns
      };
    }
    
    console.log("✅ [DB-TEST] Table structure test successful");
    
    return {
      success: true,
      message: "Database connection and permissions are working correctly"
    };
    
  } catch (error: any) {
    console.error("💥 [DB-TEST] Unexpected error during database test:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    
    return {
      success: false,
      error: "Unexpected error during database test",
      details: error.message
    };
  }
};

export const googleSignIn = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/callback`,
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
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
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
  try {
    console.log("🔐 [AUTH] Starting sign in process for email:", email);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      console.error("❌ [AUTH] Supabase auth error:", {
        message: error.message,
        status: error.status,
        name: error.name,
        stack: error.stack
      });
      onToast({
        type: "error",
        message: error?.message,
      });
      return null;
    }

    console.log("✅ [AUTH] Supabase auth successful, user ID:", data.user?.id);

    // Store authentication data in localStorage for persistence
    if (data.session) {
      setAuthStorage('accessToken', data.session.access_token);
      setAuthStorage('session', data.session);
      console.log("💾 [AUTH] Authentication data stored in localStorage");
    }

    // Check if user is blocked after successful authentication
    if (data.user) {
      console.log("🔍 [AUTH] Checking user status in database for email:", email);
      
      // First try with all columns, then fallback to minimal columns if schema is incomplete
      let userData, userError;
      
      try {
        const result = await supabase
          .from("users")
          .select("status, role, kyc_status")
          .eq("email", email)
          .single();
        userData = result.data;
        userError = result.error;
      } catch (schemaError) {
        console.warn("⚠️ [AUTH] Full schema query failed, trying minimal query:", schemaError);
        
        // Fallback to minimal query - just check if user exists
        const result = await supabase
          .from("users")
          .select("id, email, role")
          .eq("email", email)
          .single();
        userData = result.data;
        userError = result.error;
        
        // Add default values for missing columns
        if (userData) {
          userData.status = 'active'; // Default status
          userData.kyc_status = 'unverified'; // Default KYC status
          console.log("⚡ [AUTH] Using fallback defaults for missing columns");
        }
      }

      if (userError) {
        console.error("❌ [AUTH] Database query error:", {
          message: userError.message,
          details: userError.details,
          hint: userError.hint,
          code: userError.code,
          table: "users",
          email: email
        });
        
        // Check if it's a table not found error
        if (userError.code === 'PGRST116') {
          console.error("🚨 [AUTH] CRITICAL: 'users' table does not exist in database!");
        }
        
        // Check if it's a permission error
        if (userError.code === 'PGRST301') {
          console.error("🚨 [AUTH] CRITICAL: No permission to access 'users' table!");
        }
        
        onToast({
          type: "error",
          message: `Database error: ${userError.message}. Please contact support.`,
        });
        return null;
      }

      console.log("✅ [AUTH] User data retrieved:", {
        status: userData.status,
        role: userData.role,
        kyc_status: userData.kyc_status
      });

      if (userData.status === "blocked") {
        console.log("🚫 [AUTH] User account is blocked, signing out immediately");
        // Sign out the user immediately
        await supabase.auth.signOut();
        clearAuthStorage();

        onToast({
          type: "error",
          message:
            "Your account has been blocked. Please contact support for assistance.",
        });
        return null;
      }
      
      console.log("✅ [AUTH] User account is active, login successful");
    }

    return data;
  } catch (error: any) {
    console.error("💥 [AUTH] Unexpected error in signInWithPassword:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      email: email
    });
    
    onToast({
      type: "error",
      message: `Unexpected error: ${error.message}`,
    });
    return null;
  }
};

export const getSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.error(error.message);
      return { data: null, errorType: error.code };
    }

    // Check if user is blocked during session validation
    if (data.session?.user?.email) {
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("status")
        .eq("email", data.session.user.email)
        .single();

      if (!userError && userData?.status === "blocked") {
        // Sign out the blocked user
        await supabase.auth.signOut();
        return { data: null, errorType: "blocked" };
      }
    }

    return { data, errorType: null };
  } catch (error: any) {
    console.error(error.message);
    return { data: null, errorType: "error" };
  }
};

export const onSignOut = async (): Promise<void> => {
  clearStorage();
  clearAuthStorage();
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

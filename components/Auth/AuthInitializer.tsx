"use client";

import { useEffect, useRef } from "react";
import { useAtom } from "jotai";
import { tokenAtom, userDataAtom, viewModeAtom } from "@/utils/atom";
import { supabase, ensureDefaultAdminOnServer } from "@/lib/supabase/supabaseClient";
import { getUser } from "@/lib/user";
import { useRouter } from "next/navigation";

/**
 * Component to handle authentication initialization and user data management
 * This component runs once when the app loads to restore authentication state
 */
export const AuthInitializer = () => {
  const [token, setToken] = useAtom(tokenAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);
  const router = useRouter();
  const effectRun = useRef(false);

  // Check for stored authentication data on mount
  useEffect(() => {
    const checkStoredAuth = async () => {
      // Only run this effect once
      if (effectRun.current) return;
      effectRun.current = true;
      
      try {
        // Check if we have stored authentication data
        const storedToken = localStorage.getItem('accessToken');
        const storedUserData = localStorage.getItem('userData');
        
        if (storedToken && storedUserData) {
          console.log('🔄 [AUTH-INIT] Found stored auth data, verifying...');
          
          try {
            // Verify the stored token
            const { data: { user }, error } = await supabase.auth.getUser(storedToken);
            
            if (!error && user) {
              console.log('✅ [AUTH-INIT] Stored token is valid, restoring session');
              setToken(storedToken);
              
              // Parse and set user data
              const parsedUserData = JSON.parse(storedUserData);
              setUserData(parsedUserData);
            } else {
              console.log('⚠️ [AUTH-INIT] Stored token is invalid, clearing data');
              localStorage.removeItem('accessToken');
              localStorage.removeItem('userData');
              localStorage.removeItem('userInfo');
            }
          } catch (tokenError) {
            console.error('Error verifying stored token:', tokenError);
            localStorage.removeItem('accessToken');
            localStorage.removeItem('userData');
            localStorage.removeItem('userInfo');
          }
        } else {
          // Try to get current session from Supabase
          const { data: { session } } = await supabase.auth.getSession();
          if (session) {
            console.log('✅ [AUTH-INIT] Active Supabase session found');
            setToken(session.access_token);
            
            if (session.user?.email) {
              const userDataFromDB = await getUser(session.user.email);
              if (userDataFromDB) {
                setUserData(userDataFromDB);
              }
            }
          }
        }
      } catch (error) {
        console.error('Error checking stored auth:', error);
      }
    };

    checkStoredAuth();
  }, [setToken, setUserData]);

  // Handle admin user logic
  useEffect(() => {
    if (userData && userData.role === "admin") {
      console.log("Setting admin view mode for admin user");
      setViewMode("admin");
      // Only redirect to admin page if they're on the home page
      if (window.location.pathname === "/") {
        console.log("Redirecting admin to admin dashboard");
        router.push("/admin");
      }
    }
  }, [userData, setViewMode, router]);

  // Add admin initialization in a separate useEffect to prevent UI blocking
  useEffect(() => {
    // Only run admin initialization once and only if we have admin access
    if (userData?.role === "admin") {
      ensureDefaultAdminOnServer();
    }
  }, [userData]);

  // This component doesn't render anything
  return null;
};

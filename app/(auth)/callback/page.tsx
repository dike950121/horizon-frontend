"use client";

import { useEffect, useState, Suspense } from "react";
import { supabase } from "@/lib/supabase/supabaseClient";
import { useRouter, useSearchParams } from "next/navigation";
import { setStorage } from "@/utils/storage";
import EmailConfirmationDemo from "@/components/Callback/emailConfirmation";
import { useAtom, useSetAtom } from "jotai";
import { tokenAtom, userDataAtom } from "@/utils/atom";
import { handleSignupCallback } from "@/utils/api";
import { getSession } from "@/lib/auth";
import { getUser } from "@/lib/user";

const CallbackContent = () => {
  const [token, setToken] = useAtom(tokenAtom);
  const setUserData = useSetAtom(userDataAtom);

  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<
    "success" | "error" | "expired" | "invalid" | "verifying"
  >("verifying");
  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get URL parameters for email confirmation
        const token = searchParams.get('token');
        const type = searchParams.get('type');
        
        console.log("🔍 [CALLBACK] URL params:", { token, type });

        if (token && type === 'signup') {
          console.log("📧 [CALLBACK] Processing email confirmation...");
          
          // Handle email confirmation
          const { data, error } = await supabase.auth.verifyOtp({
            token_hash: token,
            type: 'signup'
          });

          if (error) {
            console.error("❌ [CALLBACK] Email confirmation failed:", error);
            setStatus("error");
            setMessage("Email confirmation failed. Please try again.");
            return;
          }

          console.log("✅ [CALLBACK] Email confirmed successfully");
        }

        // Continue with existing session handling
        const { data, errorType } = await getSession();

        if (errorType === "blocked") {
          setStatus("error");
          setMessage(
            "Your account has been blocked. Please contact support for assistance.",
          );
          return;
        }

        if (errorType) {
          return setStatus("error");
        }

        setToken(data?.session?.access_token);
        const userData = await getUser(data?.session?.user?.email);

        // Check if user is blocked
        if (userData?.status === "blocked") {
          // Sign out the user immediately
          await supabase.auth.signOut();
          setStatus("error");
          setMessage(
            "Your account has been blocked. Please contact support for assistance.",
          );
          return;
        }

        setUserData(userData);
        setStatus("success");

        // Check if user is admin and redirect accordingly
        console.log("User data after callback:", userData);
        if (userData?.role === "admin") {
          console.log("Admin user detected in callback, redirecting to /admin");
          router.push("/admin");
        } else {
          console.log("Regular user in callback, redirecting to /");
          router.push("/");
        }
      } catch (error) {
        console.error("💥 [CALLBACK] Error:", error);
        setStatus("error");
        setMessage("An error occurred during verification.");
      }
    };

    handleCallback();
  }, [searchParams, router, setToken, setUserData]);

  return (
    <section className="relative z-10 overflow-hidden pt-36 pb-16 md:pb-20 lg:pt-[180px] lg:pb-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap justify-center">
          <EmailConfirmationDemo
            status={status}
            email={"test@test.com"}
            message={message}
          />
          {/* <LoginForm /> */}
        </div>
      </div>
      <div className="absolute top-0 left-0 z-[-1]">
        <svg
          width="1440"
          height="969"
          viewBox="0 0 1440 969"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <mask
            id="mask0_95:1005"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1440"
            height="969"
          >
            <rect width="1440" height="969" fill="#090E34" />
          </mask>
          <g mask="url(#mask0_95:1005)">
            <path
              opacity="0.1"
              d="M1086.96 297.978L632.959 554.978L935.625 535.926L1086.96 297.978Z"
              fill="url(#paint0_linear_95:1005)"
            />
            <path
              opacity="0.1"
              d="M1324.5 755.5L1450 687V886.5L1324.5 967.5L-10 288L1324.5 755.5Z"
              fill="url(#paint1_linear_95:1005)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_95:1005"
              x1="1178.4"
              y1="151.853"
              x2="780.959"
              y2="453.581"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_95:1005"
              x1="160.5"
              y1="220"
              x2="1099.45"
              y2="1192.04"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

const AuthCallbackPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading...</p>
          </div>
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
};

export default AuthCallbackPage;

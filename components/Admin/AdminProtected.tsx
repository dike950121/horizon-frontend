"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUser } from "@/lib/user";

interface AdminProtectedProps {
  children: React.ReactNode;
}

const AdminProtected = ({ children }: AdminProtectedProps) => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if user has a valid session
        const { data: sessionData, errorType } = await getSession();

        if (errorType || !sessionData?.session?.user?.email) {
          router.push("/");
          return;
        }

        // Check if user is admin
        const userData = await getUser(sessionData.session.user.email);

        if (
          !userData ||
          userData.role !== "admin" ||
          userData.status === "blocked"
        ) {
          router.push("/");
          return;
        }

        setIsAuthorized(true);
      } catch (error) {
        console.error("Admin auth check error:", error);
        router.push("/");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null; // Will redirect to home
  }

  return <>{children}</>;
};

export default AdminProtected;

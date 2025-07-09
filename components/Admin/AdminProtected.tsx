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
        console.log("AdminProtected: Checking authentication...");

        // Check if user has a valid session
        const { data: sessionData, errorType } = await getSession();
        console.log("AdminProtected: Session data:", sessionData);
        console.log("AdminProtected: Error type:", errorType);

        if (errorType || !sessionData?.session?.user?.email) {
          console.log("AdminProtected: No valid session, redirecting to home");
          router.push("/");
          return;
        }

        // Check if user is admin
        const userData = await getUser(sessionData.session.user.email);
        console.log("AdminProtected: User data:", userData);

        if (
          !userData ||
          userData.role !== "admin" ||
          userData.status === "blocked"
        ) {
          console.log(
            "AdminProtected: User not admin or blocked, redirecting to home",
          );
          router.push("/");
          return;
        }

        console.log("AdminProtected: User authorized as admin");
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

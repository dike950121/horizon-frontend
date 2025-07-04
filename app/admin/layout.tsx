"use client";

import AdminHeader from "@/components/Header/AdminHeader";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { useEffect, useState } from "react";
import { useAtom, useAtomValue } from "jotai";
import { tokenAtom, userAtom, userDataAtom } from "@/utils/atom";
import { getUser } from "@/lib/user";
import { useRouter } from "next/navigation";
import { Shield, AlertTriangle } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useAtom(tokenAtom);
  const user = useAtomValue(userAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAdminAccess = async () => {
      if (!token || !user) {
        router.push("/login");
        return;
      }

      try {
        const userData = await getUser(user);
        if (userData && userData.role === "admin") {
          setIsAdmin(true);
          setUserData(userData);
        } else {
          // User is not admin, redirect to home
          router.push("/");
        }
      } catch (error) {
        console.error("Error checking admin access:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAdminAccess();
  }, [token, user, router, setUserData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">
            Checking admin access...
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="p-4 rounded-full bg-red-100 dark:bg-red-900/30 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Access Denied
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You don&apos;t have permission to access the admin panel. Only
            administrators can view this area.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 antialiased">
      <div className="relative flex min-h-screen flex-col">
        <AdminHeader />
        <main className="flex-1 pt-32">{children}</main>
        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}

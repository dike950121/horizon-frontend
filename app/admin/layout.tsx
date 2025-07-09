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
import AdminProtected from "@/components/Admin/AdminProtected";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProtected>
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 antialiased">
        <div className="relative flex min-h-screen flex-col">
          <main className="flex-1 pt-24">{children}</main>
        </div>
      </div>
    </AdminProtected>
  );
}

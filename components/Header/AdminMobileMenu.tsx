"use client";
import Link from "next/link";
import { adminMenuData } from "./adminMenuData";
import { UserCheck2, LogOut, ChevronRight, Shield, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { onSignOut } from "@/lib/auth";
import { useAtomValue, useAtom } from "jotai";
import { userDataAtom, viewModeAtom } from "@/utils/atom";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface AdminMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
}

const AdminMobileMenu = ({ isOpen, onClose, token }: AdminMobileMenuProps) => {
  const userData = useAtomValue(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-white dark:bg-gray-900"
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
              <Link
                href="/admin"
                onClick={onClose}
                className="flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:opacity-90"
              >
                <Image
                  src="/images/logo/logo.png"
                  alt="Logo"
                  priority
                  width={40}
                  height={40}
                />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
                  HZ
                </h1>
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
              >
                <svg
                  className="w-6 h-6 text-gray-600 dark:text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-8">
                {/* Admin Menu */}
                <div className="space-y-6">
                  <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Admin Panel
                  </h2>
                  <ul className="space-y-4">
                    {adminMenuData.map((menuItem, index) => (
                      <motion.li
                        key={menuItem.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <Link
                          href={menuItem.path}
                          className="flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                          onClick={onClose}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl text-emerald-600 dark:text-emerald-400">
                              {menuItem.icon}
                            </span>
                            <span className="font-medium">
                              {menuItem.title}
                            </span>
                          </div>
                          {menuItem.submenu && menuItem.submenu.length > 0 && (
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          )}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Admin Actions */}
                <div className="space-y-6">
                  <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </h2>
                  <ul className="space-y-4">
                    <motion.li
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                    >
                      <button
                        onClick={() => {
                          setViewMode("user");
                          router.push("/");
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 w-full"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl text-blue-600 dark:text-blue-400">
                            <Users />
                          </span>
                          <span className="font-medium">Switch to User</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </button>
                    </motion.li>
                  </ul>
                </div>
              </div>
            </div>

            {/* User Section */}
            {token && (
              <div className="border-t border-gray-100 dark:border-gray-800 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/30">
                      <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {userData.email}
                      </p>
                      <p className="text-sm text-emerald-600 dark:text-emerald-400">
                        Administrator
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onSignOut();
                      onClose();
                    }}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                  >
                    <LogOut className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdminMobileMenu;

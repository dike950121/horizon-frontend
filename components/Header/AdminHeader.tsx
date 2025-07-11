"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import ThemeToggler from "./ThemeToggler";
import { adminMenuData } from "./adminMenuData";
import { useAtom, useAtomValue } from "jotai";
import { tokenAtom, userDataAtom, viewModeAtom } from "@/utils/atom";
import { useRouter } from "next/navigation";

import { ChevronDown, LogOut, Shield, User, Crown, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { onSignOut } from "@/lib/auth";
import AdminMobileMenu from "./AdminMobileMenu";
import Image from "next/image";

const AdminHeader = () => {
  const [token, setToken] = useAtom(tokenAtom);
  const userData = useAtomValue(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);
  const router = useRouter();

  // Add ref for header
  const headerRef = useRef(null);

  // Navbar toggle
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => {
    setNavbarOpen(!navbarOpen);
  };

  // Sticky Navbar
  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => {
    if (window.scrollY >= 80) {
      setSticky(true);
    } else {
      setSticky(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
  });

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        // No submenus to close
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`header top-0 left-0 z-40 flex w-full items-center transition-all duration-300 ${
          sticky
            ? "!fixed !z-[9999] !bg-white/80 shadow-lg backdrop-blur-xl !transition dark:!bg-gray-900/80"
            : "absolute"
        } ${navbarOpen ? "hidden" : ""}`}
      >
        <div className="w-full mx-auto">
          {/* Top Header */}
          <div className="bg-white/95 dark:bg-gray-900/95 w-full border-b border-gray-100/50 dark:border-gray-800/50">
            <div className="relative flex items-center justify-between max-w-[1400px] mx-auto px-4 lg:px-8">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link
                  href="/admin"
                  className="py-4 flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:opacity-90"
                >
                  <Image
                    src="/images/logo/logo.png"
                    alt="Logo"
                    priority
                    width={40}
                    height={40}
                  />
                  <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 bg-clip-text text-transparent">
                    HZ
                  </h1>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-10">
                <nav className="flex items-center space-x-8">
                  {adminMenuData.map((menuItem, index) => (
                    <div key={menuItem.id} className="relative group">
                      <Link
                        href={menuItem.path}
                        className="text-lg text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 py-4 relative"
                      >
                        <span className="font-bold uppercase relative">
                          {menuItem.title}
                          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                        </span>
                      </Link>
                    </div>
                  ))}
                </nav>

                {/* Auth Buttons */}
                <div className="flex items-center space-x-6">
                  {!token ? (
                    <>
                      <Link
                        href="/login"
                        className="text-lg text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-all duration-200 relative group"
                      >
                        Login
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                      </Link>
                      <Link
                        href="/registration"
                        className="text-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white px-8 py-2.5 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/20 dark:hover:shadow-emerald-500/10"
                      >
                        Register
                      </Link>
                    </>
                  ) : (
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/30 shadow-sm">
                          <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            {userData.email}
                          </span>
                          <span className="text-xs text-emerald-600 dark:text-emerald-400">
                            Administrator
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setViewMode("user");
                          router.push("/");
                        }}
                        title="Switch to User View"
                        className="p-2.5 cursor-pointer rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                      >
                        <Users className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                      </button>
                      <div
                        onClick={() => {
                          onSignOut();
                          setToken("");
                          window.location.href = "/login";
                        }}
                        className="p-2.5 cursor-pointer rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                      >
                        <LogOut className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                      </div>
                    </div>
                  )}
                  <ThemeToggler />
                </div>
              </div>

              {/* Mobile Theme Toggle & Menu Button */}
              <div className="flex items-center lg:hidden space-x-2">
                <ThemeToggler />
                <button
                  onClick={navbarToggleHandler}
                  className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                >
                  <div className="w-6 h-6 flex flex-col justify-center items-center">
                    <span
                      className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 ${
                        navbarOpen ? "rotate-45 translate-y-1" : ""
                      }`}
                    />
                    <span
                      className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 mt-1 ${
                        navbarOpen ? "opacity-0" : ""
                      }`}
                    />
                    <span
                      className={`block w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 mt-1 ${
                        navbarOpen ? "-rotate-45 -translate-y-1" : ""
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Mobile Menu */}
      <AdminMobileMenu
        isOpen={navbarOpen}
        onClose={navbarToggleHandler}
        token={token}
      />
    </>
  );
};

export default AdminHeader;

"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import ThemeToggler from "./ThemeToggler";
import { menuData, menuData1 } from "./menuData";
import { useAtom } from "jotai";
import { tokenAtom, userDataAtom, viewModeAtom } from "@/utils/atom";
import { useRouter } from "next/navigation";

import { ChevronDown, LogOut, UserCheck2, User, Shield } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { motion, AnimatePresence } from "framer-motion";
import { onSignOut } from "@/lib/auth";
import AdminHeader from "./AdminHeader";
import Image from "next/image";

const Header = () => {
  const router = useRouter();
  const [token, setToken] = useAtom(tokenAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);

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

  // Separate submenu handlers for each menu layer
  const [primaryOpenIndex, setPrimaryOpenIndex] = useState(-1);
  const [secondaryOpenIndex, setSecondaryOpenIndex] = useState(-1);

  const handlePrimarySubmenu = (index) => {
    if (primaryOpenIndex === index) {
      setPrimaryOpenIndex(-1);
    } else {
      setPrimaryOpenIndex(index);
      setSecondaryOpenIndex(-1);
    }
  };

  const handleSecondarySubmenu = (index) => {
    if (secondaryOpenIndex === index) {
      setSecondaryOpenIndex(-1);
    } else {
      setSecondaryOpenIndex(index);
      setPrimaryOpenIndex(-1);
    }
  };

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setPrimaryOpenIndex(-1);
        setSecondaryOpenIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // If user is admin and in admin view, render admin header (after all hooks are called)
  if (token && userData && userData.role === "admin" && viewMode === "admin") {
    console.log("admin!!!!!!!!!!!!!!!!!!!");
    return <AdminHeader />;
  }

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
                  href="/"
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
                  {menuData.map((menuItem, index) => (
                    <div key={menuItem.id} className="relative group">
                      {menuItem.path ? (
                        <Link
                          href={menuItem.path}
                          className="text-lg text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 py-4 relative"
                        >
                          <span className="font-bold uppercase relative">
                            {menuItem.title}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                          </span>
                        </Link>
                      ) : (
                        <div className="relative">
                          <button
                            onClick={() => handlePrimarySubmenu(index)}
                            className="flex items-center space-x-2.5 text-lg text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 py-4"
                          >
                            <span className="font-bold uppercase relative">
                              {menuItem.title}
                              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                            </span>
                            {menuItem.submenu &&
                              menuItem.submenu.length > 0 && (
                                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                              )}
                          </button>
                          <AnimatePresence>
                            {primaryOpenIndex === index &&
                              menuItem.submenu &&
                              menuItem.submenu.length > 0 && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 10 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute left-0 mt-2 w-64 rounded-2xl bg-white/95 dark:bg-gray-800/95 shadow-xl ring-1 ring-black/5 dark:ring-white/5 backdrop-blur-xl z-50 overflow-hidden"
                                >
                                  <div className="py-2">
                                    {menuItem.submenu.map((submenuItem) => (
                                      <Link
                                        key={submenuItem.id}
                                        href={submenuItem.path}
                                        onClick={() => setPrimaryOpenIndex(-1)}
                                        className="block px-5 py-3 text-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50/50 dark:hover:bg-gray-700/30 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                                      >
                                        {submenuItem.title}
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                          </AnimatePresence>
                        </div>
                      )}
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
                          <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            {userData && userData.email}
                          </span>
                          <span className="text-xs text-emerald-600 dark:text-emerald-400">
                            {userData && userData.role === "admin" ? "Admin" : "Customer"}
                          </span>
                        </div>
                      </div>
                      {userData && userData.role === "admin" && (
                        <button
                          onClick={() => {
                            setViewMode("admin");
                            router.push("/admin");
                          }}
                          title="Switch to Admin View"
                          className="p-2.5 cursor-pointer rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
                        >
                          <Shield className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                        </button>
                      )}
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

          {/* Secondary Header */}
          <div className="bg-gray-50/30 dark:bg-gray-800/30 w-full border-b border-gray-100/50 dark:border-gray-700/50 backdrop-blur-sm">
            <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
              <nav className="hidden lg:flex items-center justify-center space-x-8 py-3">
                {menuData1.map((menuItem, index) => (
                  <div key={menuItem.id} className="relative group">
                    {menuItem.path ? (
                      <Link
                        href={menuItem.path}
                        className="flex items-center space-x-2.5 text-lg text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                      >
                        <span className="text-lg text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:scale-110">
                          {menuItem.icon}
                        </span>
                        <span className="font-bold uppercase relative">
                          {menuItem.title}
                          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                        </span>
                      </Link>
                    ) : (
                      <div className="relative">
                        <button
                          onClick={() => handleSecondarySubmenu(index)}
                          className="flex items-center space-x-2.5 text-lg text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                        >
                          <span className="text-lg text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:scale-110">
                            {menuItem.icon}
                          </span>
                          <span className="font-bold uppercase relative">
                            {menuItem.title}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
                          </span>
                          {menuItem.submenu && menuItem.submenu.length > 0 && (
                            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                          )}
                        </button>
                        <AnimatePresence>
                          {secondaryOpenIndex === index &&
                            menuItem.submenu &&
                            menuItem.submenu.length > 0 && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute left-0 mt-2 w-64 rounded-2xl bg-white/95 dark:bg-gray-800/95 shadow-xl ring-1 ring-black/5 dark:ring-white/5 backdrop-blur-xl z-50 overflow-hidden"
                              >
                                <div className="py-2">
                                  {menuItem.submenu.map((submenuItem) => (
                                    <Link
                                      key={submenuItem.id}
                                      href={submenuItem.path}
                                      onClick={() => setSecondaryOpenIndex(-1)}
                                      className="block px-5 py-3 text-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50/50 dark:hover:bg-gray-700/30 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                                    >
                                      {submenuItem.title}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={navbarOpen}
        onClose={navbarToggleHandler}
        token={token}
      />
    </>
  );
};

export default Header;

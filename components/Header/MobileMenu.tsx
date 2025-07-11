import Link from "next/link";
import { menuData, menuData1 } from "./menuData";
import { UserCheck2, LogOut, ChevronRight, ChevronDown, Shield } from "lucide-react";
import { getStorage } from "@/utils/storage";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { onSignOut } from "@/lib/auth";
import { useAtomValue, useAtom } from "jotai";
import { userAtom, userDataAtom, viewModeAtom } from "@/utils/atom";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
}

const MobileMenu = ({ isOpen, onClose, token }: MobileMenuProps) => {
  const userData = useAtomValue(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);
  const router = useRouter();

  const [openDropdowns, setOpenDropdowns] = useState<{
    [key: string]: boolean;
  }>({});

  const toggleDropdown = (id: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      // Reset dropdowns when menu closes
      setOpenDropdowns({});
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
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
              <Link
                href="/"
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
                {/* Primary Menu */}
                <div className="space-y-6">
                  <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Main Menu
                  </h2>
                  <ul className="space-y-4">
                    {menuData.map((menuItem, index) => (
                      <motion.li
                        key={menuItem.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {menuItem.path ? (
                          <Link
                            href={menuItem.path}
                            className="flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                            onClick={onClose}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl text-emerald-600 dark:text-emerald-400">
                                {menuItem.icon}
                              </span>
                              <span className="font-bold uppercase">
                                {menuItem.title}
                              </span>
                            </div>
                          </Link>
                        ) : (
                          <div className="space-y-2">
                            <button
                              onClick={() =>
                                toggleDropdown(String(menuItem.id))
                              }
                              className="w-full flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xl text-emerald-600 dark:text-emerald-400">
                                  {menuItem.icon}
                                </span>
                                <span className="font-bold uppercase">
                                  {menuItem.title}
                                </span>
                              </div>
                              {menuItem.submenu &&
                                menuItem.submenu.length > 0 && (
                                  <ChevronDown
                                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                                      openDropdowns[String(menuItem.id)]
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                )}
                            </button>
                            <AnimatePresence>
                              {openDropdowns[String(menuItem.id)] &&
                                menuItem.submenu &&
                                menuItem.submenu.length > 0 && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pl-12 space-y-2">
                                      {menuItem.submenu.map((submenuItem) => (
                                        <Link
                                          key={submenuItem.id}
                                          href={submenuItem.path}
                                          className="block py-2 text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200"
                                          onClick={onClose}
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
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Secondary Menu */}
                <div className="space-y-6">
                  <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Quick Links
                  </h2>
                  <ul className="space-y-4">
                    {menuData1.map((menuItem, index) => (
                      <motion.li
                        key={menuItem.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: (index + menuData.length) * 0.1,
                        }}
                      >
                        {menuItem.path ? (
                          <Link
                            href={menuItem.path}
                            className="flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                            onClick={onClose}
                          >
                            <span className="font-bold uppercase">
                              {menuItem.title}
                            </span>
                          </Link>
                        ) : (
                          <div className="space-y-2">
                            <button
                              onClick={() =>
                                toggleDropdown(String(menuItem.id))
                              }
                              className="w-full flex items-center justify-between p-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                            >
                              <span className="font-bold uppercase">
                                {menuItem.title}
                              </span>
                              {menuItem.submenu &&
                                menuItem.submenu.length > 0 && (
                                  <ChevronDown
                                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                                      openDropdowns[String(menuItem.id)]
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                )}
                            </button>
                            <AnimatePresence>
                              {openDropdowns[String(menuItem.id)] &&
                                menuItem.submenu &&
                                menuItem.submenu.length > 0 && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pl-12 space-y-2">
                                      {menuItem.submenu.map((submenuItem) => (
                                        <Link
                                          key={submenuItem.id}
                                          href={submenuItem.path}
                                          className="block py-2 text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200"
                                          onClick={onClose}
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
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
              {!token ? (
                <div className="flex flex-col gap-4">
                  <Link
                    href="/login"
                    className="w-full py-3.5 text-center text-base font-semibold text-gray-700 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200"
                    onClick={onClose}
                  >
                    Login
                  </Link>
                  <Link
                    href="/registration"
                    className="w-full py-3.5 text-center text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 rounded-xl transition-all duration-200 hover:shadow-lg"
                    onClick={onClose}
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/30">
                      <UserCheck2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {userData.email}
                      </p>
                      <p className="text-sm text-emerald-600 dark:text-emerald-400">
                        {userData && userData.role === "admin" ? "Admin" : "Customer"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {userData && userData.role === "admin" && (
                      <button
                        onClick={() => {
                          setViewMode("admin");
                          router.push("/admin");
                          onClose();
                        }}
                        title="Switch to Admin View"
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                      >
                        <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onSignOut();
                        onClose();
                      }}
                      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      <LogOut className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;

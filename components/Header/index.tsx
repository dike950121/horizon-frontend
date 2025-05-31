"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import { menuData, menuData1 } from "./menuData";
import { useAtom } from "jotai";
import { atomToken } from "@/utils/atom";
import { Button } from "../ui/button";
import {
  clearStorage,
  getStorage,
  removeStorage,
  setStorage,
} from "@/utils/storage";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, Moon, Sun, UserCheck2 } from "lucide-react";
const Header = () => {
  const [token, setToken] = useAtom(atomToken);

  const router = useRouter();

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

  // submenu handler
  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index) => {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <>
      <header
        className={`header top-0 left-0 z-40 flex w-full items-center ${
          sticky
            ? "!fixed !z-[9999] !bg-white !bg-opacity-80 shadow-sticky backdrop-blur-sm !transition dark:!bg-dark dark:!bg-opacity-20"
            : "absolute"
        }`}
      >
        {/* <p>sdf</p> */}
        <div className="w-full mx-auto tracking-tighter">
          <div className="bg-white dark:bg-gradient-to-r dark:from-emerald-500 dark:to-cyan-500 w-full">
            <div className="relative flex items-center justify-between max-w-[1400px] mx-auto">
              <div className="max-w-full px-4 xl:mr-6">
                <Link
                  href="/"
                  className={`header-logo block w-full ${
                    sticky ? "py-4 lg:py-3" : "py-3"
                  } `}
                >
                  <h1 className="text-4xl font-extrabold font-[arial] text-[#ff6e14]">
                    HZ
                  </h1>
                </Link>
              </div>
              <div className="flex w-full items-center justify-between px-4">
                <div>
                  <button
                    onClick={navbarToggleHandler}
                    id="navbarToggler"
                    aria-label="Mobile Menu"
                    className="absolute right-4 top-1/2 block translate-y-[-50%] rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden"
                  >
                    <span
                      className={`relative my-1.5 block h-0.5 w-[30px] bg-gray-700 transition-all duration-300 dark:bg-white ${
                        navbarOpen ? " top-[7px] rotate-45" : " "
                      }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[30px] bg-gray-700 transition-all duration-300 dark:bg-white ${
                        navbarOpen ? "opacity-0 " : " "
                      }`}
                    />
                    <span
                      className={`relative my-1.5 block h-0.5 w-[30px] bg-gray-700 transition-all duration-300 dark:bg-white ${
                        navbarOpen ? " top-[-8px] -rotate-45" : " "
                      }`}
                    />
                  </button>
                  <nav
                    id="navbarCollapse"
                    className={`navbar absolute right-0 top-full z-50 w-[250px] rounded-lg border border-gray-200 bg-white py-4 px-6 duration-300 dark:border-gray-700 dark:bg-gray-800 lg:visible lg:static lg:w-auto lg:border-none lg:!bg-transparent lg:p-0 lg:opacity-100 ${
                      navbarOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    <ul className="lg:flex lg:space-x-12 flex w-full">
                      {menuData.map((menuItem, index) => (
                        <li key={menuItem.id} className="group relative">
                          {menuItem.path ? (
                            <Link
                              href={menuItem.path}
                              className={`flex h-[0px] gap-1 tracking-tighter !rounded-full items-center hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300 text-lg md:text-sm lg:text-lg font-normal text-gray-700 dark:text-white lg:mr-0 lg:inline-flex lg:py-6 lg:px-0`}
                            >
                              {menuItem.icon}
                              {menuItem.title}
                            </Link>
                          ) : (
                            <div className="h-full flex items-center">
                              <a
                                onClick={() => handleSubmenu(index)}
                                className="flex cursor-pointer tracking-tighter gap-1 items-center justify-between font-normal text-lg md:text-sm lg:text-lg text-gray-700 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400 lg:mr-0 lg:inline-flex lg:px-0"
                              >
                                {menuItem.icon}
                                {menuItem.title}
                                <ChevronDown className="w-4 h-4" />
                              </a>
                              <div
                                className={`submenu relative top-full left-0 rounded-lg bg-white z-[9999] transition-[top] duration-300 group-hover:opacity-100 dark:bg-dark lg:invisible lg:absolute lg:top-[110%] lg:block lg:w-[250px] lg:p-4 lg:opacity-0 lg:shadow-lg lg:group-hover:visible lg:group-hover:top-full ${
                                  openIndex === index ? "block" : "hidden"
                                }`}
                              >
                                {menuItem.submenu.map((submenuItem) => (
                                  <Link
                                    href={submenuItem.path}
                                    key={submenuItem.id}
                                    className="block rounded py-2.5 text-lg md:text-sm lg:text-lg text-gray-700 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400 lg:px-3"
                                  >
                                    {submenuItem.title}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="flex items-center justify-end pr-16 lg:pr-0">
                  {!token ? (
                    <>
                      <Link
                        href="/login"
                        className="hidden py-3 px-7 text-lg md:text-sm lg:text-lg font-semibold text-gray-700 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400 md:block"
                      >
                        Login
                      </Link>
                      <Link
                        href="/registration"
                        className="ease-in-up hidden rounded-full bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 py-3 px-8 text-lg md:text-sm lg:text-lg font-semibold text-white transition duration-300 hover:shadow-signUp md:block md:px-9 lg:px-6 xl:px-9"
                      >
                        Register
                      </Link>
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <UserCheck2 className="w-6 h-6 text-gray-700 dark:text-white" />
                      <p className="text-sm md:text-sm lg:text-lg font-semibold hidden sm:block text-gray-700 dark:text-white">
                        {getStorage("user")}
                      </p>
                      <button
                        onClick={() => {
                          clearStorage();
                          setToken("");
                          window.location.href = "/login";
                        }}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full md:h-14 md:w-14"
                      >
                        <LogOut />
                      </button>
                    </div>
                  )}

                  <div>
                    <ThemeToggler />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-blue-500 w-full h-[64px] items-center justify-center lg:flex hidden">
            <div className="relative items-center justify-between max-w-[1400px] mx-auto w-full hidden lg:flex py-2">
              <div className="max-w-full px-4 xl:mr-6 flex items-center justify-between w-full">
                {/* <div></div> */}
                <nav
                  id="navbarCollapse"
                  className={`navbar absolute right-0 top-full z-50 w-[250px] rounded-lg border border-gray-200 bg-white py-4 px-6 duration-300 dark:border-gray-700 dark:bg-gray-800 lg:visible lg:static lg:w-auto lg:border-none lg:!bg-transparent lg:p-0 lg:opacity-100 ${
                    navbarOpen ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <ul className="lg:flex lg:space-x-12 flex items-center">
                    {menuData1.map((menuItem, index) => (
                      <li key={menuItem.id} className="group relative">
                        {menuItem.path ? (
                          <Link
                            href={menuItem.path}
                            className={`flex gap-1 !rounded-full items-center transition-colors duration-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-lg md:text-sm lg:text-lg font-semibold text-gray-700 dark:text-white lg:mr-0 lg:inline-flex lg:px-0`}
                          >
                            {menuItem.icon}
                            {menuItem.title}
                          </Link>
                        ) : (
                          <div className="h-full flex items-center">
                            <a
                              onClick={() => handleSubmenu(index)}
                              className="flex cursor-pointer gap-1 py-2 items-center justify-between font-semibold text-lg md:text-sm lg:text-lg text-gray-700 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400 lg:mr-0 lg:inline-flex lg:px-0"
                            >
                              {menuItem.icon}
                              {menuItem.title}
                              <ChevronDown className="w-4 h-4" />
                            </a>
                            <div
                              className={`submenu relative top-full left-0 rounded-md bg-white transition-[top] duration-300 group-hover:opacity-100 dark:bg-dark lg:invisible lg:absolute lg:top-[110%] lg:block lg:w-[250px] lg:p-4 lg:opacity-0 lg:shadow-lg lg:group-hover:visible lg:group-hover:top-full ${
                                openIndex === index ? "block" : "hidden"
                              }`}
                            >
                              {menuItem.submenu.map((submenuItem) => (
                                <Link
                                  href={submenuItem.path}
                                  key={submenuItem.id}
                                  className="block rounded py-2.5 text-lg md:text-sm lg:text-lg text-gray-700 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400 lg:px-3"
                                >
                                  {submenuItem.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

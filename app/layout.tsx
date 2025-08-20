"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "node_modules/react-modal-video/css/modal-video.css";
import {
  supabase,
  ensureDefaultAdminOnServer,
} from "@/lib/supabase/supabaseClient";
import { useEffect, useRef } from "react";
import { useAtom } from "jotai";
import { tokenAtom, userDataAtom, viewModeAtom } from "@/utils/atom";
import { Providers } from "./providers";
import { ToastContainer } from "react-toastify";
import { getUser } from "@/lib/user";
import countries from "../json/countries.json";
import { CURRENCYLAYER_ACCESS_KEY } from "@/utils/config";
import { useRouter } from "next/navigation";
import "../styles/globals.css";
// Remove the top-level call that was breaking the UI
// ensureDefaultAdminOnServer();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useAtom(tokenAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [viewMode, setViewMode] = useAtom(viewModeAtom);

  const router = useRouter();

  const effectRun = useRef(false);

  useEffect(() => {
    if (effectRun.current) return;
    effectRun.current = true;

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        setToken(session.access_token);
        const userData = await getUser(session.user.email);
        setUserData(userData);
      }
    };

    const getCountryData = async () => {
      const { data: existCountryData } = await supabase
        .from("countries")
        .select("*");
      if (existCountryData && existCountryData.length !== 0) {
        return;
      }
      const countryData = await Promise.all(
        countries.map(async (country) => {
          const response = await fetch(
            `https://restcountries.com/v3.1/name/${country}`,
          );
          const data = await response.json();
          return {
            name: country,
            flag: data[0].flags.png,
            currencies: Object.keys(data[0].currencies)[0],
            rate: 0,
          };
        }),
      );

      const currencyResposne = await fetch(
        `https://api.currencylayer.com/live?access_key=${CURRENCYLAYER_ACCESS_KEY}`,
      );

      const currencyData = (await currencyResposne.json()).quotes;

      countryData.forEach((country) => {
        country.rate = currencyData[`USD${country.currencies}`];
        if (!currencyData[`USD${country.currencies}`]) {
          country.rate = 1;
        }
      });

      await supabase.from("countries").insert(countryData);
    };

    getCountryData();

    checkSession();
  }, [setToken, setUserData]);

  useEffect(() => {
    console.log(userData);
    if (userData && userData.role === "admin") {
      console.log("Setting admin view mode for admin user");
      setViewMode("admin");
      // Only redirect to admin page if they're on the home page
      if (window.location.pathname === "/") {
        console.log("Redirecting admin to admin dashboard");
        router.push("/admin");
      }
    }
  }, [userData, setViewMode, router]);

  // Add admin initialization in a separate useEffect to prevent UI blocking
  useEffect(() => {
    // Only run admin initialization once and only if we have admin access
    if (userData?.role === "admin") {
      ensureDefaultAdminOnServer();
    }
  }, [userData]);

  return (
    <html suppressHydrationWarning lang="en">
      {/*
        <head /> will contain the components returned by the nearest parent
        head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />

      {/* <body className="dark:bg-gradient-to-br dark:from-fromGreen dark:via-viaGreen dark:to-toGreen"> */}
      <body className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 antialiased">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <ScrollToTop />
          </div>
        </Providers>
        {/* <Toaster position="top-right" /> */}
        <ToastContainer />
      </body>
    </html>
  );
}

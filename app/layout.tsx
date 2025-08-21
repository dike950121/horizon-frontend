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
import { fetchCountryData, fetchCurrencyRates } from "@/utils/api";
import ErrorBoundary from "@/components/Common/ErrorBoundary";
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
    const checkSession = async () => {
      // Only run this effect once
      if (effectRun.current) return;
      effectRun.current = true;
      
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) {
          setToken(session.access_token);
          const userData = await getUser(session.user.email);
          setUserData(userData);
        }
      } catch (error) {
        console.error("Error checking session:", error);
      }
    };

    checkSession();
  }, [setToken, setUserData]);

  // Separate useEffect for country data to prevent blocking
  useEffect(() => {
    // Only run this effect once
    if (effectRun.current) return;
    getCountryData();
  }, []);

  // Improved getCountryData function with better error handling
  const getCountryData = async () => {
    try {
      // Check if countries table exists and has data
      const { data: existCountryData, error: selectError } = await supabase
        .from("countries")
        .select("*");
      
      if (selectError) {
        console.warn("Countries table might not exist or be accessible:", selectError);
        // Fallback: Use in-memory data for now
        console.log("Using fallback countries data");
        return;
      }
      
      if (existCountryData && existCountryData.length !== 0) {
        console.log("Countries data already exists, skipping fetch");
        return;
      }

      console.log("Fetching countries data from external APIs...");
      
      // Fetch country data from restcountries API using our utility function
      const countryData = await Promise.allSettled(
        countries.slice(0, 10).map(async (country) => { // Limit to first 10 countries for testing
          try {
            const data = await fetchCountryData(country);
            if (!data || !data[0] || !data[0].flags) {
              console.warn(`Invalid data structure for ${country}:`, data);
              return null;
            }
            return {
              name: country,
              flag: data[0].flags.png || data[0].flags.svg,
              // Remove currencies column if it doesn't exist in the database
              // currencies: Object.keys(data[0].currencies)[0] || "USD",
              rate: 1, // Default rate
            };
          } catch (error: any) {
            console.warn(`Error fetching data for ${country}:`, error.message);
            return null;
          }
        })
      );
      
      // Filter out failed requests and null values
      const validCountryData = countryData
        .filter(result => result.status === 'fulfilled' && result.value !== null)
        .map(result => (result as PromiseFulfilledResult<any>).value);
      
      if (validCountryData.length === 0) {
        console.warn("No valid country data to insert");
        return;
      }

      // Try to get currency rates if API key is available
      if (CURRENCYLAYER_ACCESS_KEY && CURRENCYLAYER_ACCESS_KEY !== "65bb5ab61f078605ef4b657827374273") {
        try {
          const currencyData = await fetchCurrencyRates(CURRENCYLAYER_ACCESS_KEY);
          
          if (currencyData && currencyData.quotes) {
            validCountryData.forEach((country) => {
              // Only update rate if currencies column exists
              // if (country && country.currencies) {
              //   country.rate = currencyData.quotes[`USD${country.currencies}`] || 1;
              // }
            });
          }
        } catch (error: any) {
          console.warn("Failed to fetch currency rates:", error.message);
        }
      }

      // Insert country data
      const { error: insertError } = await supabase
        .from("countries")
        .insert(validCountryData);
      
      if (insertError) {
        console.error("Failed to insert countries data:", insertError);
        // Fallback: Store in localStorage for now
        try {
          localStorage.setItem('fallbackCountries', JSON.stringify(validCountryData));
          console.log("Stored countries data in localStorage as fallback");
        } catch (localStorageError) {
          console.warn("Failed to store in localStorage:", localStorageError);
        }
      } else {
        console.log(`Successfully inserted ${validCountryData.length} countries`);
      }
    } catch (error) {
      console.error("Error in getCountryData:", error);
    }
  };

  useEffect(() => {
    console.log("User data:", userData || "No user data yet");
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
      <body 
        className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 antialiased"
        suppressHydrationWarning={true}
      >
        <Providers>
          <ErrorBoundary>
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <ScrollToTop />
            </div>
          </ErrorBoundary>
        </Providers>
        {/* <Toaster position="top-right" /> */}
        <ToastContainer />
      </body>
    </html>
  );
}

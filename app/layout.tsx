"use client";

import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "node_modules/react-modal-video/css/modal-video.css";
import { ToastContainer } from "react-toastify";
import "../styles/globals.css";
import ErrorBoundary from "@/components/Common/ErrorBoundary";
import { AuthInitializer } from "@/components/Auth/AuthInitializer";
import { CountryDataInitializer } from "@/components/Common/CountryDataInitializer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body 
        className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 antialiased"
        suppressHydrationWarning={true}
      >
        <Providers>
          <ErrorBoundary>
            <AuthInitializer />
            <CountryDataInitializer />
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <ScrollToTop />
            </div>
          </ErrorBoundary>
          <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}

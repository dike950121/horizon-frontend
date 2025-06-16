"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/globals.css";
import { supabase } from "@/lib/supabase/supabaseClient";
import { useEffect } from "react";
import { useAtom } from "jotai";
import { tokenAtom, userAtom, userDataAtom } from "@/utils/atom";
import { Providers } from "./providers";
import { ToastContainer } from "react-toastify";
import { getUser } from "@/lib/user";
// import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useAtom(tokenAtom);
  const [user, setUser] = useAtom(userAtom);
  const [userData, setUserData] = useAtom(userDataAtom);

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        setToken(session.access_token);
        setUser(session.user.email);
        const userData = await getUser(session.user.email);
        setUserData(userData);
      }
    };

    checkSession();
  }, []);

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

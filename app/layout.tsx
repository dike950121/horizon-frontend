"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/globals.css";
import { getStorage } from "@/utils/storage";
import { supabase } from "@/lib/supabase/supabaseClient";
import { useEffect } from "react";
import { useAtom } from "jotai";
import { atomToken } from "@/utils/atom";
import { Providers } from "./providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useAtom(atomToken);

  useEffect(() => {
    const accessToken = getStorage("access_token");
    if (accessToken) {
      setToken(accessToken);
    }
    getSession();
  }, []);

  const getSession = async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error(error);
    }
    console.log(data);
  };

  return (
    <html suppressHydrationWarning lang="en">
      {/*
        <head /> will contain the components returned by the nearest parent
        head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />

      {/* <body className="dark:bg-gradient-to-br dark:from-fromGreen dark:via-viaGreen dark:to-toGreen"> */}
      <body className="dark:bg-green-blue-gradient">
        <Providers>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}

"use client";

import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { useAtom } from "jotai";
import { atomToken } from "@/utils/atom";
import { Inter } from "next/font/google";
import { useEffect } from "react";
import { getStorage } from "@/utils/storage";
import { supabase } from "@/lib/supabase/supabaseClient";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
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
    <>
      <ScrollUp />
      <Hero />
      {/* <Features /> */}
      {/* <Video /> */}
      {/* <Brands /> */}
      {/* <AboutSectionOne /> */}
      {/* <AboutSectionTwo /> */}
      {/* <Testimonials /> */}
      {/* <Pricing /> */}
      {/* <Blog /> */}
      {/* <Contact /> */}
    </>
  );
}

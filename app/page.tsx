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
import { tokenAtom } from "@/utils/atom";
import { Inter } from "next/font/google";
import { useEffect } from "react";
import { getStorage } from "@/utils/storage";
import { supabase } from "@/lib/supabase/supabaseClient";
import { motion } from "framer-motion";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className="relative">
      <ScrollUp />

      {/* Hero Section */}
      <section className="relative">
        <Hero />
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-white dark:bg-gray-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>
        <Features />
      </section>

      {/* Video Section */}
      <section className="relative py-20 bg-gray-50/50 dark:bg-gray-800/50">
        <Video />
      </section>

      {/* Brands Section */}
      <section className="relative py-20 bg-white dark:bg-gray-900">
        <Brands />
      </section>

      {/* About Sections */}
      <section className="relative py-20 bg-gray-50/50 dark:bg-gray-800/50">
        <AboutSectionOne />
      </section>

      <section className="relative py-20 bg-white dark:bg-gray-900">
        <AboutSectionTwo />
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>
        <Testimonials />
      </section>

      {/* Pricing Section */}
      <section className="relative py-20 bg-white dark:bg-gray-900">
        <Pricing />
      </section>

      {/* Blog Section */}
      <section className="relative py-20 bg-gray-50/50 dark:bg-gray-800/50">
        <Blog />
      </section>

      {/* Contact Section */}
      <section className="relative py-20 bg-white dark:bg-gray-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>
        <Contact />
      </section>
    </div>
  );
}

"use client";

import Link from "next/link";
import CurrencyCard from "./CurrencyCard";
import { useEffect, useState } from "react";
import { useAtomValue } from "jotai";
import { tokenAtom } from "@/utils/atom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import ContactUsPage from "../HomeAboutUs/ContactUs";
import OurServicesPage from "../HomeAboutUs/OurServices";
import CashPickupPage from "../OurService/CashPickup";
import ContactUsForm from "../HomeAboutUs/ContactUs/ContactUsForm";
import ContactInformation from "../HomeAboutUs/ContactUs/ContactInformation";
import ServicesHero from "../HomeAboutUs/OurServices/ServicesHero";
import ServicesGrid from "../HomeAboutUs/OurServices/ServicesGrid";
import ServicesHowWeServe from "../HomeAboutUs/OurServices/ServicesHowWeServe";
import ServicesCTA from "../HomeAboutUs/OurServices/ServicesCTA";
import CashPickupHero from "../OurService/CashPickup/CashPickupHero";
import CashPickupFeatures from "../OurService/CashPickup/CashPickupFeatures";
import CashPickupHowItWorks from "../OurService/CashPickup/CashPickupHowItWorks";
import CashPickupCTA from "../OurService/CashPickup/CashPickupCTA";

const Hero = () => {
  const token = useAtomValue(tokenAtom);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      text: "Secure Transactions",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "Instant Transfers",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Global Coverage",
    },
  ];

  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      {/* Subtle blurred background elements for depth */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Left: Hero Content (3/5) */}
            <div className="lg:col-span-3">
              <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left px-2 sm:px-4 md:px-8 lg:px-0 py-4 sm:py-8 md:py-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <p className="mb-12 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-6xl max-w-5xl w-full whitespace-normal">
                    {token
                      ? "Welcome To Horizon"
                      : "Horizon Money Transfer Platform"}
                  </p>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="mb-12 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl"
                >
                  Experience seamless global money transfers with our secure and
                  efficient platform. Send money anywhere, anytime with just a
                  few clicks.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-wrap gap-4 justify-center lg:justify-start"
                >
                  {!token && (
                    <>
                      <Link
                        href="/registration"
                        className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-xl hover:from-emerald-500 hover:to-emerald-400 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/20 dark:hover:shadow-emerald-500/10"
                      >
                        Get Started
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                      <Link
                        href="/login"
                        className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
                      >
                        Sign In
                      </Link>
                    </>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start"
                >
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                    >
                      <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                        {feature.icon}
                      </div>
                      <span className="font-medium">{feature.text}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
            {/* Right: Currency Card (2/5) */}
            <div className="lg:col-span-2 flex items-center justify-center">
              <div className="relative w-full max-w-xl">
                <CurrencyCard />
              </div>
            </div>
          </div>
          {/* <OurServicesPage /> */}
          {/* <CashPickupPage /> */}
          {/* <ContactUsPage /> */}
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto space-y-16">
          <ServicesHero />
          <ServicesGrid />
          <ServicesHowWeServe />
          <ServicesCTA />
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto space-y-16">
          <CashPickupHero />
          <CashPickupFeatures />
          <CashPickupHowItWorks />
          <CashPickupCTA />
        </div>
      </div>

      <div className="container mx-auto px-2 sm:px-4 sm:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Title and subtitle */}
          <div className="text-center mb-8 sm:mb-16">
            <h1 className="mb-4 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We&apos;re here to help. Fill out the form and our team will get
              back to you soon!
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-8 items-center justify-center">
            <div className="w-full lg:w-auto">
              <ContactUsForm />
            </div>
            <div className="w-full lg:w-auto">
              <ContactInformation />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

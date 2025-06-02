"use client";

import Link from "next/link";
import CurrencyCard from "./CurrencyCard";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { atomToken } from "@/utils/atom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

const Hero = () => {
  const [token, setToken] = useAtom(atomToken);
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
    <>
      <div
        id="home"
        className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-wrap lg:flex-nowrap lg:items-center max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16"
            >
              <div className="w-full lg:w-1/2">
                <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left px-2 sm:px-4 md:px-8 lg:px-0 py-4 sm:py-8 md:py-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <h1 className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-7xl">
                      {token
                        ? "Welcome To Horizon"
                        : "Horizon Money Transfer Platform"}
                    </h1>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mb-8 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl px-1 sm:px-2 md:px-4"
                  >
                    Experience seamless global money transfers with our secure
                    and efficient platform. Send money anywhere, anytime with
                    just a few clicks.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-wrap gap-4 justify-center lg:justify-start px-1 sm:px-2 md:px-4"
                  >
                    {!token && (
                      <>
                        <Link
                          href="/registration"
                          className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-xl hover:from-emerald-500 hover:to-emerald-400 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/20 dark:hover:shadow-emerald-500/10"
                        >
                          Get Started
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                        <Link
                          href="/login"
                          className="inline-flex items-center px-8 py-4 text-base font-semibold text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200"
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
                    className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start px-1 sm:px-2 md:px-4"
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

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="w-full lg:w-1/2 mt-12 lg:mt-0 px-2 sm:px-4 md:px-8 lg:px-0 py-4 sm:py-8 md:py-12 flex items-center justify-center"
              >
                <div className="relative w-full flex justify-center">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-emerald-400/20 rounded-3xl blur-2xl" />
                  <div className="relative w-full max-w-md">
                    <CurrencyCard />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;

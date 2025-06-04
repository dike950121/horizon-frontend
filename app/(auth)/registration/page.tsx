"use client";

import RegistrationForm from "@/components/Auth/Registration/registration-form";
import { Check, Shield, Zap, Globe, UserCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Shield className="w-5 h-5" />,
    text: "Secure Registration",
  },
  {
    icon: <UserCheck className="w-5 h-5" />,
    text: "Identity Verification",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    text: "Global Access",
  },
];

const SignupPage = () => {
  return (
    <div
      id="register"
      className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex items-center justify-center px-4 sm:px-8 md:px-12 lg:px-20 xl:px-24">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 text-center lg:text-left py-4 sm:py-8 md:py-12"
            >
              <h1 className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-6xl">
                Join Horizon
              </h1>
              <p className="mb-8 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300">
                Create your account to access our platform&apos;s features for
                sending and receiving money, managing transactions, and more.
              </p>

              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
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
              </div>

              <div className="mt-8 text-center lg:text-left">
                <p className="text-gray-600 dark:text-gray-300">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors duration-200"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </motion.div>

            {/* Right Content - Registration Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative">
                {/* <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-emerald-400/20 rounded-3xl blur-2xl" /> */}
                <RegistrationForm />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

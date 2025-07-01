"use client";

import RegistrationForm from "@/components/Auth/Registration/registration-form";
import { Check, Shield, Zap, Globe, UserCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import ContactUsPage from "@/components/HomeAboutUs/ContactUs";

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
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      {/* Subtle blurred background elements for depth */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Left: Registration Content (3/5) */}
            <div className="lg:col-span-3">
              <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left px-2 sm:px-4 md:px-8 lg:px-0 py-4 sm:py-8 md:py-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <p className="mb-12 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-6xl max-w-5xl w-full whitespace-normal">
                    Join Horizon
                  </p>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="mb-12 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl"
                >
                  Create your account to access our platform&apos;s features for
                  sending and receiving money, managing transactions, and more.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-wrap gap-4 justify-center lg:justify-start"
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
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="mt-12 text-center lg:text-left"
                >
                  <p className="text-gray-600 dark:text-gray-300">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors duration-200"
                    >
                      Sign in
                    </Link>
                  </p>
                </motion.div>
              </div>
            </div>
            {/* Right: Registration Form (2/5) */}
            <div className="lg:col-span-2 flex items-center justify-center">
              <div className="relative w-full max-w-xl">
                <RegistrationForm />
              </div>
            </div>
          </div>
          <ContactUsPage />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

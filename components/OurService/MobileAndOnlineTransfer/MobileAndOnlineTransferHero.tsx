"use client";

import { motion } from "framer-motion";
import { Smartphone, Globe, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileAndOnlineTransferHero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl mb-8 shadow-2xl"
      >
        <Smartphone className="w-12 h-12 text-white" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400 text-5xl md:text-6xl lg:text-7xl"
      >
        Mobile & Online
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600">
          Money Transfer
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-12 text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-4xl mx-auto"
      >
        Send money instantly from anywhere in the world using your mobile device
        or computer. Secure, fast, and convenient transfers with competitive
        rates and real-time tracking.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <Button
          size="lg"
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105"
        >
          Start Transfer Now
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300"
        >
          Learn More
        </Button>
      </motion.div>

      {/* Feature Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Instant Transfers
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Send money in seconds with real-time processing
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Global Reach
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Transfer to over 200 countries worldwide
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Mobile First
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Optimized for mobile and desktop devices
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default MobileAndOnlineTransferHero;

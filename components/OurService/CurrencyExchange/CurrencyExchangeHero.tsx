"use client";

import { motion } from "framer-motion";
import { DollarSign, ArrowRight, TrendingUp, Shield } from "lucide-react";

const CurrencyExchangeHero = () => {
  return (
    <section className="relative z-10">
      <div className="text-center space-y-8">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 bg-clip-text text-transparent">
              Currency Exchange
            </span>
            <br />
            <span className="text-gray-900 dark:text-white">
              Made Simple & Secure
            </span>
          </h1>
        </motion.div>

        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-2xl">
            <DollarSign className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed"
        >
          Get the best exchange rates for over 150+ currencies worldwide.
          Real-time rates, instant transfers, and competitive fees with complete
          transparency and security.
        </motion.p>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 text-lg"
        >
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-5 h-5" />
            <span>Best Rates</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Shield className="w-5 h-5" />
            <span>Secure</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <ArrowRight className="w-5 h-5" />
            <span>Instant</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
            Exchange Now
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 font-semibold text-lg rounded-xl hover:bg-emerald-600 hover:text-white transition-all duration-300">
            View Rates
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrencyExchangeHero;

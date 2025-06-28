"use client";

import { motion } from "framer-motion";
import {
  User,
  Search,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Globe,
  Shield,
  Clock,
} from "lucide-react";

const CurrencyExchangeHowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Select Currencies",
      description:
        "Choose your source and target currencies from our extensive list of 150+ options",
      icon: Globe,
    },
    {
      number: "02",
      title: "Enter Amount",
      description:
        "Input the amount you want to exchange and see real-time conversion rates",
      icon: Search,
    },
    {
      number: "03",
      title: "Review & Confirm",
      description:
        "Review the exchange rate, fees, and total amount before confirming",
      icon: CreditCard,
    },
    {
      number: "04",
      title: "Get Your Money",
      description:
        "Receive your converted currency instantly in your account or wallet",
      icon: CheckCircle,
    },
  ];

  const highlights = [
    {
      icon: Clock,
      title: "Instant Processing",
      description: "Get your money converted in seconds, not days",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Bank-level security with encryption and fraud protection",
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Exchange currencies from anywhere in the world",
    },
  ];

  return (
    <section className="relative z-10">
      <div className="space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            How{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
              Currency Exchange
            </span>{" "}
            Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Simple 4-step process to exchange your currencies quickly and
            securely
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 text-center">
                  {/* Step Number */}
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white font-bold text-xl">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-6">
                    <step.icon className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (except for last step) */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10"
                  >
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why Exchange With Us
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Experience the difference with our advanced currency exchange
              platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                  <highlight.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {highlight.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrencyExchangeHowItWorks;

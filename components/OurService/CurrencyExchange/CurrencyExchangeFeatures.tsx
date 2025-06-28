"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Clock,
  Shield,
  TrendingUp,
  CheckCircle,
  DollarSign,
  Smartphone,
  Lock,
} from "lucide-react";

const CurrencyExchangeFeatures = () => {
  const features = [
    {
      icon: Globe,
      title: "150+ Currencies",
      description:
        "Exchange between 150+ global currencies with real-time rates",
    },
    {
      icon: Clock,
      title: "Instant Exchange",
      description: "Get your money converted instantly with no waiting time",
    },
    {
      icon: TrendingUp,
      title: "Best Rates",
      description: "Competitive exchange rates with no hidden fees",
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Bank-level security with encryption and fraud protection",
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Exchange currencies on-the-go with our mobile app",
    },
    {
      icon: Lock,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your needs",
    },
  ];

  const benefits = [
    "No hidden fees or charges",
    "Real-time exchange rates",
    "Instant currency conversion",
    "Secure and encrypted transactions",
    "24/7 customer support",
    "Mobile and web access",
    "Competitive rates",
    "Fast processing times",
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
            Why Choose Our{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
              Currency Exchange
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Experience the most reliable and efficient currency exchange service
            with competitive rates and unmatched security.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Key Benefits
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Everything you need for seamless currency exchange
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span className="text-lg text-gray-700 dark:text-gray-300">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrencyExchangeFeatures;

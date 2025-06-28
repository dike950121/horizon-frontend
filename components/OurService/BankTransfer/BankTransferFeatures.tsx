"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Shield,
  DollarSign,
  Clock,
  Users,
  CheckCircle,
  Globe,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BankTransferFeatures = () => {
  const features = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Direct Bank Transfer",
      description:
        "Send money directly to bank accounts worldwide with secure SWIFT and SEPA transfers.",
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Bank-Level Security",
      description:
        "Advanced encryption and fraud protection systems ensure your transfers are always secure.",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Competitive Rates",
      description:
        "Get the best exchange rates with transparent pricing and no hidden fees.",
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
      gradient: "from-green-500 to-green-600",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fast Processing",
      description:
        "Most transfers are processed within 1-3 business days with real-time tracking.",
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Coverage",
      description:
        "Transfer to banks in over 200 countries with support for 140+ currencies.",
      color: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
      gradient: "from-indigo-500 to-indigo-600",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "24/7 Support",
      description:
        "Round-the-clock customer support to help with all your transfer needs.",
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30",
      gradient: "from-red-500 to-red-600",
    },
  ];

  const benefits = [
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "No recipient registration required",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "Real-time transfer tracking",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "Multiple payment methods",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "Secure SWIFT transfers",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "Competitive exchange rates",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      text: "Instant transfer notifications",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Why Choose Our
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
            {" "}
            Bank Transfer Service
          </span>
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Experience secure, fast, and reliable international bank transfers
          with competitive rates and transparent fees.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Card className="h-full bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                >
                  <div className="text-white">{feature.icon}</div>
                </div>
                <CardTitle className={`text-2xl font-bold ${feature.color}`}>
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-3xl p-8 md:p-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Everything You Need for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
                {" "}
                Bank Transfers
              </span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Our bank transfer service is designed to provide the most secure
              and efficient way to send money internationally with complete
              transparency.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  {benefit.icon}
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {benefit.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-500 to-blue-600 rounded-3xl p-8 text-white">
              <div className="text-center">
                <Building2 className="w-16 h-16 mx-auto mb-6 text-white" />
                <h4 className="text-2xl font-bold mb-4">
                  Global Banking Network
                </h4>
                <p className="text-emerald-100 mb-6">
                  Partner with major banks worldwide
                </p>
                <div className="bg-white/20 rounded-2xl p-4">
                  <div className="text-3xl font-bold">200+</div>
                  <div className="text-sm text-emerald-100">
                    Countries Supported
                  </div>
                </div>
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BankTransferFeatures;

"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  User,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Globe,
  Shield,
  Zap,
} from "lucide-react";

const MobileAndOnlineTransferHowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <User className="w-8 h-8" />,
      title: "Create Account",
      description:
        "Sign up in minutes with your email and phone number. No complex verification required.",
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      number: "02",
      icon: <CreditCard className="w-8 h-8" />,
      title: "Add Payment Method",
      description:
        "Link your bank account, credit card, or use digital wallets for instant transfers.",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      number: "03",
      icon: <Globe className="w-8 h-8" />,
      title: "Select Destination",
      description:
        "Choose from 200+ countries and select your preferred delivery method.",
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      number: "04",
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Send & Track",
      description:
        "Complete your transfer and track it in real-time until delivery confirmation.",
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
      gradient: "from-green-500 to-green-600",
    },
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Processing",
      description: "Most transfers are processed within minutes",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Encrypted",
      description: "Bank-level security protects every transaction",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile Optimized",
      description: "Perfect experience on any device",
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
          How
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
            {" "}
            Mobile & Online Transfer
          </span>{" "}
          Works
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Send money globally in just 4 simple steps. Our streamlined process
          makes international transfers as easy as sending a text message.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 transform -translate-y-1/2 z-0" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm z-20">
                {step.number}
              </div>

              {/* Step Card */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <div className="text-white">{step.icon}</div>
                </div>

                <h3 className={`text-2xl font-bold ${step.color} mb-4`}>
                  {step.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow (except for last step) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                  <ArrowRight className="w-8 h-8 text-emerald-500" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Section */}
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
              Why Choose Our
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
                {" "}
                Platform?
              </span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Our mobile and online transfer platform is designed with user
              experience in mind, providing the fastest, safest, and most
              convenient way to send money globally.
            </p>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="text-white">{feature.icon}</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-500 to-blue-600 rounded-3xl p-8 text-white">
              <div className="text-center">
                <Smartphone className="w-16 h-16 mx-auto mb-6 text-white" />
                <h4 className="text-2xl font-bold mb-4">Download Our App</h4>
                <p className="text-emerald-100 mb-6">
                  Get the full experience with our mobile app
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-2xl p-4">
                    <div className="text-2xl font-bold">iOS</div>
                    <div className="text-sm text-emerald-100">App Store</div>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-4">
                    <div className="text-2xl font-bold">Android</div>
                    <div className="text-sm text-emerald-100">Play Store</div>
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

export default MobileAndOnlineTransferHowItWorks;

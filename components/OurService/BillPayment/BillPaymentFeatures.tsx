import { motion } from "framer-motion";
import { FileText, Zap, Shield, Bell, RefreshCw, Receipt } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Multiple Bills",
    description:
      "Pay utilities, mobile, internet, insurance, and other bills all in one convenient platform.",
  },
  {
    icon: Zap,
    title: "Instant Payment",
    description:
      "Process payments instantly with real-time confirmation and immediate bill status updates.",
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    description:
      "Bank-level encryption and fraud protection ensure your payment information stays safe.",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description:
      "Never miss a payment with automated reminders and due date notifications.",
  },
  {
    icon: RefreshCw,
    title: "Auto-Pay Setup",
    description:
      "Set up automatic payments for recurring bills to save time and avoid late fees.",
  },
  {
    icon: Receipt,
    title: "Digital Receipts",
    description:
      "Get instant digital receipts and payment confirmations for all your transactions.",
  },
];

const BillPaymentFeatures = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    className="mb-16"
  >
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="text-center mb-12 font-bold text-4xl md:text-5xl text-gray-900 dark:text-white"
    >
      Why Choose Our Service
    </motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
            <feature.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {feature.title}
          </h3>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

export default BillPaymentFeatures;

import { motion } from "framer-motion";
import {
  CreditCard,
  Monitor,
  Globe,
  Smartphone,
  BarChart3,
  DollarSign,
} from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "Payment Processing",
    description:
      "Fast and secure payment processing with support for all major credit cards and digital wallets.",
  },
  {
    icon: Monitor,
    title: "Point of Sale",
    description:
      "Complete POS solutions with hardware and software integration for retail businesses.",
  },
  {
    icon: Globe,
    title: "Online Payments",
    description:
      "Accept payments on your website with our secure payment gateway and checkout solutions.",
  },
  {
    icon: Smartphone,
    title: "Mobile Payments",
    description:
      "Mobile payment solutions for on-the-go transactions with NFC and QR code support.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Comprehensive analytics and reporting tools to track sales, trends, and business performance.",
  },
  {
    icon: DollarSign,
    title: "Multi-Currency",
    description:
      "Accept payments in multiple currencies with automatic conversion and competitive exchange rates.",
  },
];

const MerchantServicesFeatures = () => (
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

export default MerchantServicesFeatures;

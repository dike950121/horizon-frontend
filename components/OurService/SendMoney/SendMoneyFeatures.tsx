import { motion } from "framer-motion";
import { Zap, Globe, Shield, DollarSign, Clock, Eye } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Transfers",
    description:
      "Send money in minutes to most destinations worldwide with our lightning-fast transfer network.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Connect with over 100 countries and territories through our extensive global network.",
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    description:
      "Bank-level security with encryption and fraud protection to keep your money safe.",
  },
  {
    icon: DollarSign,
    title: "Competitive Rates",
    description:
      "Get the best exchange rates and low fees for your international money transfers.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Round-the-clock customer support to help you with any questions or issues.",
  },
  {
    icon: Eye,
    title: "Real-time Tracking",
    description:
      "Track your transfer status in real-time with detailed updates and notifications.",
  },
];

const SendMoneyFeatures = () => (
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

export default SendMoneyFeatures;

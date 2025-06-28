import { motion } from "framer-motion";
import { Store } from "lucide-react";

const MerchantServicesHero = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="text-center mb-16"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 rounded-3xl mb-8 shadow-2xl"
    >
      <Store className="w-12 h-12 text-white" />
    </motion.div>
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-500 text-5xl md:text-6xl lg:text-7xl"
    >
      Merchant Services
    </motion.h1>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="mb-8 text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
    >
      Accept payments from customers worldwide with our comprehensive merchant
      solutions. Point of sale, online payments, mobile transactions, and
      powerful analytics to grow your business.
    </motion.p>
  </motion.section>
);

export default MerchantServicesHero;

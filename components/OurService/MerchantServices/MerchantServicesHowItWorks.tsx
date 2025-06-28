import { motion } from "framer-motion";
import {
  UserPlus,
  Settings,
  CreditCard,
  TrendingUp,
  Store,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Setup Account",
    description:
      "Create your merchant account with simple verification and business documentation.",
  },
  {
    icon: Settings,
    title: "Integrate System",
    description:
      "Connect our payment solutions to your existing POS, website, or mobile app.",
  },
  {
    icon: CreditCard,
    title: "Start Accepting",
    description:
      "Begin accepting payments from customers with instant transaction processing.",
  },
  {
    icon: TrendingUp,
    title: "Grow Business",
    description:
      "Use analytics and insights to optimize your business and increase sales.",
  },
];

const MerchantServicesHowItWorks = () => (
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
      How It Works
    </motion.h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start space-x-6"
          >
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl shadow-lg">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <div className="mt-2 text-center">
                <span className="inline-flex items-center justify-center w-8 h-8 bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 text-sm font-bold rounded-full">
                  {index + 1}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {step.title}
              </h3>
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="relative bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-3xl p-8 border border-emerald-200 dark:border-emerald-800">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 rounded-3xl" />
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full mb-8 shadow-2xl">
              <Store className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Business Growth
            </h3>
            <p className="text-xl leading-relaxed text-gray-600 dark:text-gray-300">
              Our merchant services are designed to help your business grow with
              secure payments, comprehensive analytics, and global reach
              capabilities.
            </p>
          </div>
        </div>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl" />
        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-600/20 rounded-full blur-2xl" />
      </motion.div>
    </div>
  </motion.section>
);

export default MerchantServicesHowItWorks;

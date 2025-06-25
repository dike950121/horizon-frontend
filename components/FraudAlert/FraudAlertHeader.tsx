import { motion } from "framer-motion";
import { Shield, AlertTriangle, Eye, Zap } from "lucide-react";

const FraudAlertHeader = () => {
  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      text: "Real-time Monitoring",
    },
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      text: "Instant Alerts",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      text: "24/7 Surveillance",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "Quick Response",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl mb-8 shadow-xl"
      >
        <AlertTriangle className="w-10 h-10 text-white" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-red-400 text-4xl md:text-5xl lg:text-6xl"
      >
        Fraud Alert Center
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-12 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl max-w-4xl mx-auto"
      >
        Stay protected with our advanced fraud detection system. Report
        suspicious activities, monitor your account security, and get instant
        alerts about potential threats to your financial safety.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-wrap gap-6 justify-center"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-3 text-gray-600 dark:text-gray-300"
          >
            <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
              {feature.icon}
            </div>
            <span className="font-medium">{feature.text}</span>
          </div>
        ))}
      </motion.div>

      {/* Emergency Alert Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-12 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-800/50 rounded-2xl p-6 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-800/50 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-bold text-red-800 dark:text-red-200 mb-1">
              Emergency Response
            </h3>
            <p className="text-red-600 dark:text-red-300">
              If you suspect fraud, contact us immediately at{" "}
              <span className="font-semibold">1-800-FRAUD-ALERT</span> or use
              the form below.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FraudAlertHeader;

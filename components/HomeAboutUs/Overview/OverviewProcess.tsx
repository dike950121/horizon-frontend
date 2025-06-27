import { motion } from "framer-motion";
import { Send, ArrowRightLeft, CheckCircle, Users } from "lucide-react";

const steps = [
  {
    icon: <Send className="w-8 h-8 text-emerald-500" />,
    title: "Send Money",
    desc: "Choose your destination and amount.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-emerald-500" />,
    title: "Transfer Processed",
    desc: "We handle your transfer securely and quickly.",
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-emerald-500" />,
    title: "Delivered",
    desc: "Funds arrive at your recipient, often instantly.",
  },
  {
    icon: <Users className="w-8 h-8 text-emerald-500" />,
    title: "Support",
    desc: "Our team is here for you every step of the way.",
  },
];

const OverviewProcess = () => (
  <section className="mb-20">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
      How Horizon Works
    </h2>
    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-xs"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
            {step.icon}
          </div>
          <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-2">
            {step.title}
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-200 font-medium mb-2">
            {step.desc}
          </p>
          {i < steps.length - 1 && (
            <div className="hidden md:block w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-200 my-4" />
          )}
        </motion.div>
      ))}
    </div>
  </section>
);

export default OverviewProcess;

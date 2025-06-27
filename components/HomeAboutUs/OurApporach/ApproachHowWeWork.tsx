import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle, Send, Users } from "lucide-react";

const steps = [
  {
    icon: <Send className="w-8 h-8 text-emerald-500" />,
    title: "Initiate Transfer",
    desc: "Start your transfer easily via our intuitive platform.",
  },
  {
    icon: <ArrowRight className="w-8 h-8 text-emerald-500" />,
    title: "Secure Processing",
    desc: "We process your transaction with advanced security and compliance checks.",
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-emerald-500" />,
    title: "Instant Delivery",
    desc: "Funds are delivered quickly and reliably to your recipient.",
  },
  {
    icon: <Users className="w-8 h-8 text-emerald-500" />,
    title: "Ongoing Support",
    desc: "Our team is here for you every step of the way.",
  },
];

const ApproachHowWeWork = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="flex flex-col md:flex-row items-center gap-12 bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl p-8 md:p-16"
  >
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-emerald-700 dark:text-emerald-300">
        How We Work
      </h2>
      <ol className="space-y-6 mb-6">
        {steps.map((step, i) => (
          <li key={step.title} className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg">
              {step.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                {step.title}
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-200 font-medium">
                {step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Our streamlined process ensures your money gets where it needs to
        go—safely, quickly, and with full support.
      </p>
    </div>
    <div className="flex-1 flex justify-center">
      <Image
        src="/images/approach-howwework.jpg"
        alt="How Horizon Works"
        width={400}
        height={400}
        className="rounded-2xl shadow-2xl object-cover"
      />
    </div>
  </motion.section>
);

export default ApproachHowWeWork;

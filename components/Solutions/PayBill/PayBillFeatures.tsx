import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Globe,
  ShieldCheck,
  Zap,
  CreditCard,
  Clock,
  DollarSign,
  Smartphone,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Global Coverage",
    description:
      "Pay bills in over 100 countries with local payment methods and competitive exchange rates.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-white" />,
    title: "Secure Payments",
    description:
      "Bank-level encryption and fraud protection ensure your payments are always secure.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <Zap className="w-10 h-10 text-white" />,
    title: "Instant Processing",
    description:
      "Most payments are processed instantly with real-time confirmation and tracking.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <CreditCard className="w-10 h-10 text-white" />,
    title: "Multiple Payment Methods",
    description:
      "Pay with credit cards, bank transfers, digital wallets, and local payment options.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <Clock className="w-10 h-10 text-white" />,
    title: "24/7 Service",
    description:
      "Pay your bills anytime, anywhere with our round-the-clock service availability.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <DollarSign className="w-10 h-10 text-white" />,
    title: "Low Fees",
    description:
      "Competitive fees and transparent pricing with no hidden charges or surprise costs.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <Smartphone className="w-10 h-10 text-white" />,
    title: "Mobile App",
    description:
      "Pay bills on the go with our user-friendly mobile application for iOS and Android.",
    gradient: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-white" />,
    title: "Auto-Pay Options",
    description:
      "Set up recurring payments for regular bills and never miss a due date again.",
    gradient: "from-emerald-500 to-emerald-600",
  },
];

const PayBillFeatures = () => {
  return (
    <section className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Why Choose Horizon for Bill Payments?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Experience the future of bill payments with our comprehensive platform
          designed for convenience, security, and reliability.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardHeader className="flex flex-col items-center justify-center pb-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
                {feature.description}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PayBillFeatures;

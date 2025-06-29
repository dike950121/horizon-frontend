import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Star,
  Gift,
  Zap,
  TrendingUp,
  Shield,
  Globe,
  Smartphone,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Star className="w-10 h-10 text-white" />,
    title: "Earn Points Instantly",
    description:
      "Get points immediately after every successful money transfer. No waiting, no delays - rewards you can count on.",
  },
  {
    icon: <Gift className="w-10 h-10 text-white" />,
    title: "Redeem Anywhere",
    description:
      "Use your points for cashback, gift cards, discounts, or exclusive partner offers worldwide.",
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-white" />,
    title: "Level Up System",
    description:
      "Advance through tiers and unlock better rewards, lower fees, and exclusive benefits as you transfer more.",
  },
  {
    icon: <Zap className="w-10 h-10 text-white" />,
    title: "Instant Redemption",
    description:
      "Redeem your rewards instantly with no processing delays. Get your benefits immediately.",
  },
  {
    icon: <Shield className="w-10 h-10 text-white" />,
    title: "Secure & Reliable",
    description:
      "Your points are protected with bank-level security. Never lose your hard-earned rewards.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Global Rewards",
    description:
      "Earn and redeem rewards across 100+ countries with our international partner network.",
  },
  {
    icon: <Smartphone className="w-10 h-10 text-white" />,
    title: "Mobile App",
    description:
      "Track your points, redeem rewards, and manage your account on the go with our mobile app.",
  },
  {
    icon: <Clock className="w-10 h-10 text-white" />,
    title: "No Expiry",
    description:
      "Your points never expire. Save them up and redeem whenever you want, no time pressure.",
  },
];

const GetRewardedFeatures = () => {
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
          Why Choose Horizon Rewards?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Experience the most rewarding money transfer program with instant
          points, flexible redemption, and exclusive member benefits.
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

export default GetRewardedFeatures;

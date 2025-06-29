import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  Zap,
  Shield,
  Globe,
  Smartphone,
  Bell,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Calendar className="w-10 h-10 text-white" />,
    title: "Flexible Scheduling",
    description:
      "Schedule payments for any date and time. Set up one-time or recurring transfers with daily, weekly, monthly, or custom intervals.",
  },
  {
    icon: <Clock className="w-10 h-10 text-white" />,
    title: "Never Miss a Payment",
    description:
      "Automated transfers ensure you never miss important payments. Set it once and forget about it - we'll handle the rest.",
  },
  {
    icon: <Zap className="w-10 h-10 text-white" />,
    title: "Instant Notifications",
    description:
      "Get real-time notifications when payments are scheduled, processed, or completed. Stay informed every step of the way.",
  },
  {
    icon: <Shield className="w-10 h-10 text-white" />,
    title: "Bank-Level Security",
    description:
      "Your scheduled payments are protected with the same security measures as regular transfers. Your money is always safe.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Global Scheduling",
    description:
      "Schedule payments to any country worldwide. Support for 100+ countries with competitive exchange rates.",
  },
  {
    icon: <Smartphone className="w-10 h-10 text-white" />,
    title: "Mobile Management",
    description:
      "Manage all your scheduled payments from your mobile device. Schedule, modify, or cancel payments on the go.",
  },
  {
    icon: <Bell className="w-10 h-10 text-white" />,
    title: "Smart Reminders",
    description:
      "Receive intelligent reminders before payments are processed. Customize notification preferences to suit your needs.",
  },
  {
    icon: <Settings className="w-10 h-10 text-white" />,
    title: "Easy Modifications",
    description:
      "Modify or cancel scheduled payments anytime before processing. Full control over your payment schedule.",
  },
];

const SchedulePaymentFeatures = () => {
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
          Why Choose Scheduled Payments?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Experience the convenience of automated money transfers with our
          comprehensive scheduling system designed for your busy lifestyle.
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

export default SchedulePaymentFeatures;

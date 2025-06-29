import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  Shield,
  DollarSign,
  Zap,
  Calendar,
  Bell,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

const benefits = [
  {
    icon: <Clock className="w-8 h-8 text-white" />,
    title: "Save Time",
    description:
      "Set up payments once and never worry about them again. Automate your financial obligations and focus on what matters most.",
    stats: "Save 2-3 hours per month",
  },
  {
    icon: <Shield className="w-8 h-8 text-white" />,
    title: "Avoid Late Fees",
    description:
      "Never miss a payment deadline again. Automated scheduling ensures your payments are always on time.",
    stats: "100% on-time payment rate",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-white" />,
    title: "Better Budgeting",
    description:
      "Plan your finances with confidence. Know exactly when money will be transferred and budget accordingly.",
    stats: "Improve budget accuracy by 85%",
  },
  {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "Instant Processing",
    description:
      "Scheduled payments are processed instantly at the specified time. No delays, no waiting.",
    stats: "Instant processing at scheduled time",
  },
  {
    icon: <Calendar className="w-8 h-8 text-white" />,
    title: "Flexible Scheduling",
    description:
      "Choose from multiple scheduling options. Daily, weekly, monthly, or custom intervals to fit your needs.",
    stats: "6+ scheduling intervals available",
  },
  {
    icon: <Bell className="w-8 h-8 text-white" />,
    title: "Smart Notifications",
    description:
      "Stay informed with intelligent notifications. Get reminders before payments and confirmations after processing.",
    stats: "Real-time notifications",
  },
];

const stats = [
  {
    value: "2.5M+",
    label: "Scheduled Payments",
    icon: <Calendar className="w-6 h-6" />,
  },
  {
    value: "99.9%",
    label: "Success Rate",
    icon: <CheckCircle className="w-6 h-6" />,
  },
  {
    value: "150+",
    label: "Countries Supported",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    value: "24/7",
    label: "Processing",
    icon: <Zap className="w-6 h-6" />,
  },
];

const SchedulePaymentBenefits = () => {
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
          Benefits of Scheduled Payments
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Discover how automated payment scheduling can transform your financial
          management and give you peace of mind.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {benefit.description}
                </p>
                <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4">
                  <div className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
                    {benefit.stats}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Statistics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Millions
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our scheduled payment system has processed millions of transactions
            worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Comparison Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8" />
              <h3 className="text-2xl font-bold">
                Why Choose Scheduled Payments?
              </h3>
            </div>
            <p className="text-lg mb-8 opacity-90">
              Compare the traditional payment method with our automated
              scheduling solution
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-bold mb-4">Traditional Method</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Manual payment each time</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Risk of forgetting payments</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Late fees and penalties</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>Time-consuming process</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <h4 className="text-lg font-bold mb-4">Scheduled Payments</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span>Set once, forget about it</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span>Never miss a payment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span>No late fees or penalties</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span>Time-saving automation</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentBenefits;

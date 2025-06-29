import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  Users,
  Globe,
  Shield,
  Clock,
  DollarSign,
  CheckCircle,
  Zap,
} from "lucide-react";

const stats = [
  {
    icon: <DollarSign className="w-8 h-8 text-emerald-500" />,
    value: "$2.5B+",
    label: "Total Payments Processed",
    description: "Bill payments processed across all providers",
    change: "+15%",
    trend: "up",
  },
  {
    icon: <Users className="w-8 h-8 text-blue-500" />,
    value: "2.8M+",
    label: "Active Users",
    description: "Customers using our bill payment service",
    change: "+8%",
    trend: "up",
  },
  {
    icon: <Globe className="w-8 h-8 text-purple-500" />,
    value: "100+",
    label: "Countries Supported",
    description: "Global coverage with local payment methods",
    change: "+5",
    trend: "up",
  },
  {
    icon: <Shield className="w-8 h-8 text-green-500" />,
    value: "99.9%",
    label: "Security Rate",
    description: "Fraud-free transactions with bank-level security",
    change: "+0.1%",
    trend: "up",
  },
  {
    icon: <Clock className="w-8 h-8 text-orange-500" />,
    value: "<30s",
    label: "Average Processing Time",
    description: "Lightning-fast bill payment processing",
    change: "-5s",
    trend: "down",
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-emerald-500" />,
    value: "15K+",
    label: "Supported Providers",
    description: "Utility companies and service providers",
    change: "+500",
    trend: "up",
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    value: "24/7",
    label: "Service Availability",
    description: "Round-the-clock bill payment service",
    change: "100%",
    trend: "up",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-pink-500" />,
    value: "98%",
    label: "Customer Satisfaction",
    description: "Happy customers rate our service",
    change: "+2%",
    trend: "up",
  },
];

const PayBillStats = () => {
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
          Trusted by Millions Worldwide
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Our bill payment platform has processed billions of dollars in
          payments and continues to grow with millions of satisfied customers.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 flex items-center justify-center mx-auto mb-4"
                >
                  {stat.icon}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {stat.description}
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      stat.trend === "up"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                    }`}
                  >
                    <TrendingUp
                      className={`w-3 h-3 ${stat.trend === "down" ? "rotate-180" : ""}`}
                    />
                    {stat.change}
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <Card className="bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              viewport={{ once: true }}
              className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <TrendingUp className="w-10 h-10" />
            </motion.div>
            <h3 className="text-3xl font-bold mb-4">
              #1 Bill Payment Platform
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Recognized as the leading bill payment service with the highest
              customer satisfaction and fastest processing times in the
              industry.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>PCI DSS Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>Global Security Standards</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default PayBillStats;

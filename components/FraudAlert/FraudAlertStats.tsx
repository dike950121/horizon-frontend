import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";

const FraudAlertStats = () => {
  const fraudTrends = [
    {
      month: "Jan",
      detected: 45,
      prevented: 42,
      resolved: 38,
    },
    {
      month: "Feb",
      detected: 52,
      prevented: 48,
      resolved: 45,
    },
    {
      month: "Mar",
      detected: 38,
      prevented: 35,
      resolved: 32,
    },
    {
      month: "Apr",
      detected: 61,
      prevented: 58,
      resolved: 55,
    },
    {
      month: "May",
      detected: 47,
      prevented: 44,
      resolved: 41,
    },
    {
      month: "Jun",
      detected: 55,
      prevented: 52,
      resolved: 49,
    },
  ];

  const performanceMetrics = [
    {
      title: "Detection Rate",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      icon: <Shield className="w-5 h-5" />,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      title: "Prevention Rate",
      value: "89.7%",
      change: "+1.8%",
      trend: "up",
      icon: <CheckCircle className="w-5 h-5" />,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Response Time",
      value: "2.3m",
      change: "-0.5m",
      trend: "down",
      icon: <Clock className="w-5 h-5" />,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "False Positives",
      value: "3.2%",
      change: "-0.8%",
      trend: "down",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
  ];

  const maxValue = Math.max(
    ...fraudTrends.map((item) =>
      Math.max(item.detected, item.prevented, item.resolved),
    ),
  );

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      {metric.title}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </span>
                      <div
                        className={`flex items-center gap-1 text-sm font-medium ${
                          metric.trend === "up"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {metric.trend === "up" ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {metric.change}
                      </div>
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                    <div className={metric.color}>{metric.icon}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Fraud Trends Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                Fraud Trends (Last 6 Months)
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Chart Legend */}
              <div className="flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Detected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Prevented
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Resolved
                  </span>
                </div>
              </div>

              {/* Chart Bars */}
              <div className="flex items-end justify-between gap-2 h-48">
                {fraudTrends.map((item, index) => (
                  <div
                    key={item.month}
                    className="flex flex-col items-center gap-2 flex-1"
                  >
                    <div className="flex items-end gap-1 w-full h-32">
                      <div
                        className="w-full bg-red-500 rounded-t-sm transition-all duration-300 hover:bg-red-600"
                        style={{
                          height: `${(item.detected / maxValue) * 100}%`,
                        }}
                      ></div>
                      <div
                        className="w-full bg-blue-500 rounded-t-sm transition-all duration-300 hover:bg-blue-600"
                        style={{
                          height: `${(item.prevented / maxValue) * 100}%`,
                        }}
                      ></div>
                      <div
                        className="w-full bg-emerald-500 rounded-t-sm transition-all duration-300 hover:bg-emerald-600"
                        style={{
                          height: `${(item.resolved / maxValue) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {fraudTrends.reduce((sum, item) => sum + item.detected, 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Total Detected
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {fraudTrends.reduce((sum, item) => sum + item.prevented, 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Total Prevented
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {fraudTrends.reduce((sum, item) => sum + item.resolved, 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Total Resolved
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default FraudAlertStats;

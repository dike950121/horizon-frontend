"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  AlertTriangle,
  Eye,
  Zap,
  Activity,
  TrendingUp,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  MapPin,
  Users,
  BarChart3,
  Lock,
  Smartphone,
  Globe,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FraudAlertPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);

  const emergencyContact = () => {
    setIsEmergencyMode(true);
    // Simulate emergency call
    setTimeout(() => setIsEmergencyMode(false), 3000);
  };

  const stats = [
    {
      title: "Active Threats",
      value: "12",
      change: "+3",
      trend: "up",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30",
      gradient: "from-red-500 to-red-600",
    },
    {
      title: "Prevented Today",
      value: "47",
      change: "+8",
      trend: "up",
      icon: <Shield className="w-5 h-5" />,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      title: "Response Time",
      value: "1.2m",
      change: "-0.3m",
      trend: "down",
      icon: <Clock className="w-5 h-5" />,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "Success Rate",
      value: "96.8%",
      change: "+2.1%",
      trend: "up",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
      gradient: "from-purple-500 to-purple-600",
    },
  ];

  const recentAlerts = [
    {
      id: "ALT-001",
      type: "Suspicious Transaction",
      severity: "High",
      time: "2 minutes ago",
      amount: "$2,450",
      location: "New York, NY",
      status: "Investigating",
    },
    {
      id: "ALT-002",
      type: "Account Takeover",
      severity: "Critical",
      time: "15 minutes ago",
      amount: "$8,900",
      location: "Los Angeles, CA",
      status: "Blocked",
    },
    {
      id: "ALT-003",
      type: "Phishing Attempt",
      severity: "Medium",
      time: "1 hour ago",
      amount: "N/A",
      location: "Online",
      status: "Resolved",
    },
  ];

  const securityFeatures = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "AI-Powered Detection",
      description:
        "Advanced machine learning algorithms detect threats in real-time",
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "24/7 Monitoring",
      description:
        "Continuous surveillance of all transactions and account activities",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Response",
      description: "Automated blocking and immediate notification systems",
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/50 border-red-200 dark:border-red-800";
      case "High":
        return "text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-900/50 border-orange-200 dark:border-orange-800";
      case "Medium":
        return "text-yellow-700 dark:text-yellow-300 bg-yellow-100 dark:bg-yellow-900/50 border-yellow-200 dark:border-yellow-800";
      default:
        return "text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800";
    }
  };

  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      {/* Animated Background Elements */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div> */}

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 rounded-3xl mb-8 shadow-2xl"
            >
              <AlertTriangle className="w-12 h-12 text-white" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-red-400 text-5xl md:text-6xl lg:text-7xl"
            >
              Fraud Alert Center
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12 text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-4xl mx-auto"
            >
              Advanced fraud detection and prevention system protecting your
              financial security 24/7. Real-time monitoring, instant alerts, and
              rapid response to keep your money safe.
            </motion.p>

            {/* Emergency Action Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                onClick={emergencyContact}
                disabled={isEmergencyMode}
                className="px-8 py-4 text-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-2xl hover:shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isEmergencyMode ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Phone className="w-5 h-5 mr-3" />
                    Emergency Contact
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                className="px-8 py-4 text-lg font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 rounded-2xl"
              >
                <Mail className="w-5 h-5 mr-3" />
                Report Fraud
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                >
                  <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:scale-105">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                            {stat.title}
                          </p>
                          <div className="flex items-center gap-3">
                            <span className="text-3xl font-bold text-gray-900 dark:text-white">
                              {stat.value}
                            </span>
                            <div
                              className={`flex items-center gap-1 text-sm font-bold ${
                                stat.trend === "up"
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-red-600 dark:text-red-400"
                              }`}
                            >
                              {stat.trend === "up" ? "↗" : "↘"}
                              {stat.change}
                            </div>
                          </div>
                        </div>
                        <div
                          className={`p-4 rounded-2xl ${stat.bgColor} group-hover:bg-gradient-to-r ${stat.gradient} group-hover:text-white transition-all duration-300`}
                        >
                          <div
                            className={
                              stat.color +
                              " group-hover:text-white transition-colors duration-300"
                            }
                          >
                            {stat.icon}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Recent Alerts & Security Features */}
            <div className="lg:col-span-2 space-y-8">
              {/* Recent Alerts */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
                          <Activity className="w-6 h-6 text-red-600 dark:text-red-400" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                          Recent Alerts
                        </CardTitle>
                      </div>
                      <Button variant="outline" className="rounded-xl">
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentAlerts.map((alert, index) => (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: 1.4 + index * 0.1,
                          }}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <div className="flex items-center gap-3 mb-2">
                                <span className="font-bold text-gray-900 dark:text-white">
                                  {alert.id}
                                </span>
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(alert.severity)}`}
                                >
                                  {alert.severity}
                                </span>
                              </div>
                              <p className="font-semibold text-gray-800 dark:text-gray-200">
                                {alert.type}
                              </p>
                              <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {alert.location}
                                </span>
                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                  {alert.amount}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                              {alert.status}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-500">
                              {alert.time}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Security Features */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                        <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                        Security Features
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      {securityFeatures.map((feature, index) => (
                        <motion.div
                          key={feature.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.6,
                            delay: 1.8 + index * 0.1,
                          }}
                          className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-800/50 rounded-2xl hover:shadow-lg transition-all duration-300"
                        >
                          <div
                            className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-4`}
                          >
                            <div className={feature.color}>{feature.icon}</div>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                            {feature.description}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right Column - Quick Actions & Contact */}
            <div className="space-y-8">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                        <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                        Quick Actions
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Button className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                        <AlertTriangle className="w-5 h-5 mr-3" />
                        Report Suspicious Activity
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 rounded-xl"
                      >
                        <Eye className="w-5 h-5 mr-3" />
                        View Security Report
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 rounded-xl"
                      >
                        <BarChart3 className="w-5 h-5 mr-3" />
                        Security Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Emergency Contacts */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200/50 dark:border-red-800/50 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
                        <Phone className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <CardTitle className="text-xl font-bold text-red-800 dark:text-red-200">
                        Emergency Contacts
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-red-800 dark:text-red-200">
                            24/7 Fraud Hotline
                          </span>
                          <span className="text-lg font-bold text-red-600 dark:text-red-400">
                            1-800-FRAUD-ALERT
                          </span>
                        </div>
                        <p className="text-sm text-red-600 dark:text-red-300">
                          Immediate assistance for fraud reports
                        </p>
                      </div>

                      <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-red-800 dark:text-red-200">
                            Security Team
                          </span>
                          <span className="text-lg font-bold text-red-600 dark:text-red-400">
                            1-800-SECURITY
                          </span>
                        </div>
                        <p className="text-sm text-red-600 dark:text-red-300">
                          General security inquiries
                        </p>
                      </div>

                      <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/30 rounded-xl border border-red-200 dark:border-red-800">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                          <div>
                            <h4 className="font-semibold text-red-800 dark:text-red-200 mb-1">
                              Immediate Action Required
                            </h4>
                            <p className="text-sm text-red-600 dark:text-red-300">
                              If you suspect fraud, contact us immediately.
                              Every minute counts.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FraudAlertPage;

"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  Shield,
  TrendingUp,
  TrendingDown,
  Activity,
  Eye,
  Bell,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
} from "lucide-react";
import { motion, AnimatePresence, easeOut } from "framer-motion";

const RiskMonitoring = () => {
  const [riskAlerts, setRiskAlerts] = useState([
    {
      id: 1,
      type: "high_value_transaction",
      severity: "high",
      title: "Large Transaction Detected",
      description:
        "Transaction of $50,000 detected from user john.doe@example.com",
      timestamp: "2024-01-20 14:30:00",
      status: "pending",
      riskScore: 85,
      amount: 50000,
      userId: "user_001",
    },
    {
      id: 2,
      type: "suspicious_pattern",
      severity: "medium",
      title: "Unusual Transaction Pattern",
      description: "Multiple small transactions from same IP address",
      timestamp: "2024-01-20 13:15:00",
      status: "investigating",
      riskScore: 65,
      amount: 2500,
      userId: "user_002",
    },
    {
      id: 3,
      type: "kyc_risk",
      severity: "high",
      title: "KYC Risk Alert",
      description: "User with incomplete KYC attempting large transfer",
      timestamp: "2024-01-20 12:45:00",
      status: "resolved",
      riskScore: 90,
      amount: 15000,
      userId: "user_003",
    },
    {
      id: 4,
      type: "location_mismatch",
      severity: "medium",
      title: "Location Mismatch",
      description:
        "Transaction from different country than user's registered address",
      timestamp: "2024-01-20 11:20:00",
      status: "pending",
      riskScore: 70,
      amount: 8000,
      userId: "user_004",
    },
  ]);

  const [riskStats, setRiskStats] = useState({
    totalAlerts: 0,
    highRiskAlerts: 0,
    resolvedAlerts: 0,
    averageRiskScore: 0,
    totalAmountAtRisk: 0,
    activeInvestigations: 0,
  });

  const [filterSeverity, setFilterSeverity] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    // Calculate stats
    const totalAlerts = riskAlerts.length;
    const highRiskAlerts = riskAlerts.filter(
      (alert) => alert.severity === "high",
    ).length;
    const resolvedAlerts = riskAlerts.filter(
      (alert) => alert.status === "resolved",
    ).length;
    const averageRiskScore = Math.round(
      riskAlerts.reduce((sum, alert) => sum + alert.riskScore, 0) / totalAlerts,
    );
    const totalAmountAtRisk = riskAlerts.reduce(
      (sum, alert) => sum + alert.amount,
      0,
    );
    const activeInvestigations = riskAlerts.filter(
      (alert) => alert.status === "investigating",
    ).length;

    setRiskStats({
      totalAlerts,
      highRiskAlerts,
      resolvedAlerts,
      averageRiskScore,
      totalAmountAtRisk,
      activeInvestigations,
    });
  }, [riskAlerts]);

  const filteredAlerts = riskAlerts.filter((alert) => {
    const matchesSeverity =
      filterSeverity === "all" || alert.severity === filterSeverity;
    const matchesStatus =
      filterStatus === "all" || alert.status === filterStatus;
    return matchesSeverity && matchesStatus;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            High
          </span>
        );
      case "medium":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
            Medium
          </span>
        );
      case "low":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Low
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {severity}
          </span>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
            Pending
          </span>
        );
      case "investigating":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
            Investigating
          </span>
        );
      case "resolved":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Resolved
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {status}
          </span>
        );
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return "text-red-600 dark:text-red-400";
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-green-600 dark:text-green-400";
  };

  const handleResolveAlert = (id: number) => {
    setRiskAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, status: "resolved" } : alert,
      ),
    );
  };

  const handleInvestigateAlert = (id: number) => {
    setRiskAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, status: "investigating" } : alert,
      ),
    );
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: easeOut },
    }),
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.8 + i * 0.15, ease: easeOut },
    }),
  };

  const alertVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 1.2 + i * 0.1, ease: easeOut },
    }),
  };

  return (
    <div className="container mx-auto px-4 py-8 text-lg md:text-xl">
      {/* Header */}
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeOut }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2"
        >
          Risk Monitoring
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-600 dark:text-gray-300"
        >
          Monitor and manage risk alerts, fraud detection, and security threats
        </motion.p>
      </motion.div>

      {/* Risk Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: "Total Alerts",
            value: riskStats.totalAlerts,
            icon: (
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            ),
            color: "bg-red-100 dark:bg-red-900/30",
            valueColor: "text-gray-900 dark:text-white",
          },
          {
            title: "High Risk",
            value: riskStats.highRiskAlerts,
            icon: <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />,
            color: "bg-red-100 dark:bg-red-900/30",
            valueColor: "text-red-600 dark:text-red-400",
          },
          {
            title: "Amount at Risk",
            value: `$${riskStats.totalAmountAtRisk.toLocaleString()}`,
            icon: (
              <DollarSign className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            ),
            color: "bg-yellow-100 dark:bg-yellow-900/30",
            valueColor: "text-gray-900 dark:text-white",
          },
          {
            title: "Avg Risk Score",
            value: riskStats.averageRiskScore,
            icon: (
              <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            ),
            color: "bg-blue-100 dark:bg-blue-900/30",
            valueColor: getRiskScoreColor(riskStats.averageRiskScore),
          },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-200"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={statCardVariants}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-medium text-gray-600 dark:text-gray-400">
                  {card.title}
                </p>
                <p className={`text-3xl font-bold mt-1 ${card.valueColor}`}>
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>{card.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Risk Trend Chart Placeholder */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-8"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={0}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Risk Trend (Last 7 Days)
          </h3>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm text-green-600 dark:text-green-400">
              -12% from last week
            </span>
          </div>
        </div>
        <div className="h-64 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">
            Risk trend chart would be displayed here
          </p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-6"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={1}
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-gray-600 dark:text-gray-400">
              Severity:
            </span>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Severities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-gray-600 dark:text-gray-400">
              Status:
            </span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Risk Alerts */}
      <div className="space-y-4">
        {filteredAlerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-200"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={alertVariants}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {alert.title}
                  </h3>
                  {getSeverityBadge(alert.severity)}
                  {getStatusBadge(alert.status)}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  {alert.description}
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {alert.timestamp}
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />$
                    {alert.amount.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Activity className="w-4 h-4" />
                    Risk Score:{" "}
                    <span className={getRiskScoreColor(alert.riskScore)}>
                      {alert.riskScore}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  <Eye className="w-4 h-4" />
                </button>
                {alert.status === "pending" && (
                  <>
                    <button
                      className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                      onClick={() => handleInvestigateAlert(alert.id)}
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                      onClick={() => handleResolveAlert(alert.id)}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  </>
                )}
                {alert.status === "investigating" && (
                  <button
                    className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                    onClick={() => handleResolveAlert(alert.id)}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-12 shadow-lg border border-gray-100 dark:border-gray-700 text-center">
          <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Risk Alerts
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            No alerts match your current filters. All systems are operating
            normally.
          </p>
        </div>
      )}
    </div>
  );
};

export default RiskMonitoring;

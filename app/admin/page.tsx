"use client";

import { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/Auth";
import {
  Users,
  CreditCard,
  TrendingUp,
  Activity,
  AlertTriangle,
  Shield,
  BarChart3,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { motion, AnimatePresence, easeOut } from "framer-motion";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTransactions: 0,
    totalRevenue: 0,
    activeRates: 0,
    flaggedTransactions: 0,
    systemHealth: "healthy",
  });

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: "user_registration",
      message: "New user registered: john.doe@example.com",
      time: "2 minutes ago",
      status: "success",
    },
    {
      id: 2,
      type: "transaction",
      message: "Large transaction flagged for review: $10,000",
      time: "5 minutes ago",
      status: "warning",
    },
    {
      id: 3,
      type: "rate_update",
      message: "Exchange rate updated for USD/EUR",
      time: "10 minutes ago",
      status: "success",
    },
  ]);

  useEffect(() => {
    // Simulate loading stats
    setStats({
      totalUsers: 1247,
      totalTransactions: 8934,
      totalRevenue: 125000,
      activeRates: 45,
      flaggedTransactions: 23,
      systemHealth: "healthy",
    });
  }, []);

  const statCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: easeOut },
    }),
  };

  const StatCard = ({ title, value, icon, color, change, index }) => (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-200"
      custom={index}
      initial="hidden"
      animate="visible"
      variants={statCardVariants}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
          {change && (
            <p
              className={`text-lg mt-1 ${change > 0 ? "text-green-600" : "text-red-600"}`}
            >
              {change > 0 ? "+" : ""}
              {change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
      </div>
    </motion.div>
  );

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.8 + i * 0.15, ease: easeOut },
    }),
  };

  const ActivityItem = ({ activity, index }) => (
    <motion.div
      className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform duration-200"
      custom={index}
      initial="hidden"
      animate="visible"
      variants={statCardVariants}
    >
      <div
        className={`p-2 rounded-full ${
          activity.status === "success"
            ? "bg-green-100 dark:bg-green-900/30"
            : activity.status === "warning"
              ? "bg-yellow-100 dark:bg-yellow-900/30"
              : "bg-red-100 dark:bg-red-900/30"
        }`}
      >
        {activity.status === "success" ? (
          <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
        ) : activity.status === "warning" ? (
          <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
        ) : (
          <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
        )}
      </div>
      <div className="flex-1">
        <p className="text-xl text-gray-900 dark:text-white">
          {activity.message}
        </p>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">
          {activity.time}
        </p>
      </div>
    </motion.div>
  );

  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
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
            Admin Dashboard
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-600 dark:text-gray-300"
          >
            Welcome to the Horizon Money Transfer administration panel
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: "Total Users",
              value: stats.totalUsers.toLocaleString(),
              icon: (
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              ),
              color: "bg-blue-100 dark:bg-blue-900/30",
              change: 12,
            },
            {
              title: "Total Transactions",
              value: stats.totalTransactions.toLocaleString(),
              icon: (
                <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400" />
              ),
              color: "bg-green-100 dark:bg-green-900/30",
              change: 8,
            },
            {
              title: "Total Revenue",
              value: `$${stats.totalRevenue.toLocaleString()}`,
              icon: (
                <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              ),
              color: "bg-emerald-100 dark:bg-emerald-900/30",
              change: 15,
            },
            {
              title: "Active Rates",
              value: stats.activeRates,
              icon: (
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              ),
              color: "bg-purple-100 dark:bg-purple-900/30",
              change: -2,
            },
          ].map((card, i) => (
            <StatCard key={card.title} {...card} index={i} />
          ))}
        </div>

        {/* System Health & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
            >
              {i === 0 ? (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      System Health
                    </h3>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        stats.systemHealth === "healthy"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {stats.systemHealth}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-gray-600 dark:text-gray-400">
                        Database
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-lg text-green-600 dark:text-green-400">
                          Online
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-gray-600 dark:text-gray-400">
                        API Services
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-lg text-green-600 dark:text-green-400">
                          Online
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-gray-600 dark:text-gray-400">
                        Payment Gateway
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-lg text-green-600 dark:text-green-400">
                          Online
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                      Active Alerts
                    </h3>
                    <div className="px-3 py-1 rounded-full bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-sm font-medium">
                      {stats.flaggedTransactions}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <span className="text-lg text-red-800 dark:text-red-200">
                        Flagged Transactions
                      </span>
                      <span className="text-lg font-medium text-red-800 dark:text-red-200">
                        {stats.flaggedTransactions}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <span className="text-lg text-yellow-800 dark:text-yellow-200">
                        Pending Reviews
                      </span>
                      <span className="text-lg font-medium text-yellow-800 dark:text-yellow-200">
                        5
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <span className="text-lg text-blue-800 dark:text-blue-200">
                        System Updates
                      </span>
                      <span className="text-lg font-medium text-blue-800 dark:text-blue-200">
                        2
                      </span>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* Recent Activity */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          custom={2}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h3>
            <button className="text-lg text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300">
              View All
            </button>
          </div>
          <div className="space-y-4 text-lg">
            {recentActivity.map((activity, i) => (
              <ActivityItem key={activity.id} activity={activity} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );
};

export default AdminDashboard;

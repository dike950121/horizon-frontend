"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  AlertTriangle,
  FileText,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const KYCApproval = () => {
  const [kycApplications, setKycApplications] = useState([
    {
      id: 1,
      userId: "user_001",
      userName: "John Doe",
      userEmail: "john.doe@example.com",
      status: "pending",
      submittedAt: "2024-01-20 10:30:00",
      documentType: "passport",
      documentNumber: "AB123456",
      country: "United States",
      riskScore: "low",
      notes: "Documents appear to be valid",
    },
    {
      id: 2,
      userId: "user_002",
      userName: "Jane Smith",
      userEmail: "jane.smith@example.com",
      status: "pending",
      submittedAt: "2024-01-20 09:15:00",
      documentType: "driver_license",
      documentNumber: "DL789012",
      country: "Canada",
      riskScore: "medium",
      notes: "Address verification needed",
    },
    {
      id: 3,
      userId: "user_003",
      userName: "Mike Johnson",
      userEmail: "mike.johnson@example.com",
      status: "approved",
      submittedAt: "2024-01-19 14:20:00",
      documentType: "national_id",
      documentNumber: "NI345678",
      country: "United Kingdom",
      riskScore: "low",
      notes: "Approved - all documents verified",
    },
    {
      id: 4,
      userId: "user_004",
      userName: "Sarah Wilson",
      userEmail: "sarah.wilson@example.com",
      status: "rejected",
      submittedAt: "2024-01-19 11:45:00",
      documentType: "passport",
      documentNumber: "PP901234",
      country: "Australia",
      riskScore: "high",
      notes: "Document appears to be expired",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = kycApplications.filter(
    (app) => filterStatus === "all" || app.status === filterStatus,
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
            Pending
          </span>
        );
      case "approved":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Approved
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            Rejected
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {status}
          </span>
        );
    }
  };

  const getRiskScoreBadge = (score: string) => {
    switch (score) {
      case "low":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Low
          </span>
        );
      case "medium":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
            Medium
          </span>
        );
      case "high":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            High
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            {score}
          </span>
        );
    }
  };

  const handleApprove = (id: number) => {
    setKycApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "approved" } : app)),
    );
  };

  const handleReject = (id: number) => {
    setKycApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "rejected" } : app)),
    );
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: "easeOut" },
    }),
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.8 + i * 0.15, ease: "easeOut" },
    }),
  };

  return (
    <div className="container mx-auto px-4 py-8 text-lg md:text-xl">
      {/* Header */}
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2"
        >
          Manual KYC Approval
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-600 dark:text-gray-300"
        >
          Review and approve Know Your Customer applications
        </motion.p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: "Total Applications",
            value: kycApplications.length,
            icon: (
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            ),
            color: "bg-blue-100 dark:bg-blue-900/30",
          },
          {
            title: "Pending Review",
            value: kycApplications.filter((app) => app.status === "pending")
              .length,
            icon: (
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            ),
            color: "bg-yellow-100 dark:bg-yellow-900/30",
          },
          {
            title: "Approved",
            value: kycApplications.filter((app) => app.status === "approved")
              .length,
            icon: (
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            ),
            color: "bg-green-100 dark:bg-green-900/30",
          },
          {
            title: "Rejected",
            value: kycApplications.filter((app) => app.status === "rejected")
              .length,
            icon: (
              <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            ),
            color: "bg-red-100 dark:bg-red-900/30",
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
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.color}`}>{card.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-6"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={0}
      >
        <div className="flex items-center gap-4">
          <span className="text-lg font-medium text-gray-600 dark:text-gray-400">
            Filter by status:
          </span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </motion.div>

      {/* Applications Table */}
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        custom={1}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Document
                </th>
                <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3 text-right text-lg font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredApplications.map((application) => (
                <tr
                  key={application.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-lg font-medium text-gray-900 dark:text-white">
                        {application.userName}
                      </div>
                      <div className="text-lg text-gray-500 dark:text-gray-400">
                        {application.userEmail}
                      </div>
                      <div className="text-base text-gray-400 dark:text-gray-500">
                        {application.country}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-lg font-medium text-gray-900 dark:text-white capitalize">
                        {application.documentType.replace("_", " ")}
                      </div>
                      <div className="text-lg text-gray-500 dark:text-gray-400">
                        {application.documentNumber}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(application.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRiskScoreBadge(application.riskScore)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-lg text-gray-500 dark:text-gray-400">
                    {application.submittedAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-lg font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                        onClick={() => setSelectedApplication(application)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {application.status === "pending" && (
                        <>
                          <button
                            className="p-1 text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                            onClick={() => handleApprove(application.id)}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                            onClick={() => handleReject(application.id)}
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  KYC Application Details
                </h3>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <XCircle className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Applicant Information
                  </h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Name
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white">
                          {selectedApplication.userName}
                        </p>
                      </div>
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Email
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white">
                          {selectedApplication.userEmail}
                        </p>
                      </div>
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Country
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white">
                          {selectedApplication.country}
                        </p>
                      </div>
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Risk Score
                        </p>
                        <div className="mt-1">
                          {getRiskScoreBadge(selectedApplication.riskScore)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Document Information
                  </h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Document Type
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white capitalize">
                          {selectedApplication.documentType.replace("_", " ")}
                        </p>
                      </div>
                      <div>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                          Document Number
                        </p>
                        <p className="text-lg font-medium text-gray-900 dark:text-white">
                          {selectedApplication.documentNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Notes
                  </h4>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <p className="text-lg text-gray-900 dark:text-white">
                      {selectedApplication.notes}
                    </p>
                  </div>
                </div>

                {selectedApplication.status === "pending" && (
                  <div className="flex space-x-3 pt-4">
                    <button
                      onClick={() => {
                        handleApprove(selectedApplication.id);
                        setSelectedApplication(null);
                      }}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedApplication.id);
                        setSelectedApplication(null);
                      }}
                      className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KYCApproval;

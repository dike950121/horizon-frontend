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
  User as UserIcon,
} from "lucide-react";
import { motion, AnimatePresence, easeOut } from "framer-motion";
import { getKYCUsers, updateUserKYCStatus, KYCStatus, User } from "@/lib/user";

const randomFromArray = (arr: string[]) =>
  arr[Math.floor(Math.random() * arr.length)];
const randomDateThisMonth = () => {
  const now = new Date();
  const day = Math.floor(Math.random() * now.getDate()) + 1;
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")} ${String(Math.floor(Math.random() * 24)).padStart(2, "0")}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}:00`;
};

const DOCUMENT_TYPES = ["passport", "driver_license", "national_id"];
const RISK_SCORES = ["low", "medium", "high"];

const KYCApproval = () => {
  const [kycApplications, setKycApplications] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<"approve" | "reject" | null>(
    null,
  );

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const users = await getKYCUsers();
      // Generate mock data for each user
      const applications = users.map((user) => {
        const documentType = randomFromArray(DOCUMENT_TYPES);
        const documentNumber =
          documentType === "passport"
            ? `P${Math.floor(100000 + Math.random() * 900000)}`
            : documentType === "driver_license"
              ? `DL${Math.floor(100000 + Math.random() * 900000)}`
              : `NID${Math.floor(100000 + Math.random() * 900000)}`;
        return {
          id: user.id,
          userId: user.id,
          userName: user.email.split("@")[0],
          userEmail: user.email,
          status: user.kyc_status,
          submittedAt: randomDateThisMonth(),
          documentType,
          documentNumber,
          country: "United States",
          riskScore: randomFromArray(RISK_SCORES),
          notes: "-",
        };
      });
      setKycApplications(applications);
      setLoading(false);
    };
    fetchUsers();
  }, []);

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
      case "verified":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            Verified
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
            Rejected
          </span>
        );
      case "unverified":
        return (
          <span className="px-2 py-1 text-lg font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 rounded-full">
            Unverified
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

  const handleApprove = async (id: string) => {
    setSelectedApplication(kycApplications.find((app) => app.id === id));
    setModalAction("approve");
    setShowModal(true);
  };

  const handleReject = async (id: string) => {
    setSelectedApplication(kycApplications.find((app) => app.id === id));
    setModalAction("reject");
    setShowModal(true);
  };

  const handleConfirmAction = async () => {
    if (!selectedApplication || !modalAction) return;
    const id = selectedApplication.id;
    if (modalAction === "approve") {
      const success = await updateUserKYCStatus(id, "verified");
      if (success) {
        setKycApplications((prev) =>
          prev.map((app) =>
            app.id === id ? { ...app, status: "verified" } : app,
          ),
        );
      }
    } else if (modalAction === "reject") {
      const success = await updateUserKYCStatus(id, "rejected");
      if (success) {
        setKycApplications((prev) =>
          prev.map((app) =>
            app.id === id ? { ...app, status: "rejected" } : app,
          ),
        );
      }
    }
    setShowModal(false);
    setSelectedApplication(null);
    setModalAction(null);
  };

  const handleCancelAction = () => {
    setShowModal(false);
    setSelectedApplication(null);
    setModalAction(null);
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-lg md:text-xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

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
            value: kycApplications.filter((app) => app.status === "verified")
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
            <option value="verified">Verified</option>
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
                        {application.userEmail}
                      </div>
                      <div className="text-lg text-gray-500 dark:text-gray-400">
                        US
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
                        onClick={() => {
                          setSelectedApplication(application);
                          setModalAction(null);
                          setShowModal(false);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {/* Conditionally show approve/reject buttons based on kyc_status */}
                      {(application.status === "pending" ||
                        application.status === "unverified") && (
                        <button
                          className="p-1 text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                          onClick={() => {
                            setSelectedApplication(application);
                            setModalAction("approve");
                            setShowModal(true);
                          }}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {application.status === "pending" && (
                        <button
                          className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                          onClick={() => {
                            setSelectedApplication(application);
                            setModalAction("reject");
                            setShowModal(true);
                          }}
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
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
      {selectedApplication && !showModal && !modalAction && (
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
      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && selectedApplication && modalAction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleCancelAction}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                  {modalAction === "reject" ? (
                    <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                  ) : (
                    <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Confirm {modalAction === "reject" ? "Rejection" : "Approval"}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to {modalAction} KYC for user{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {selectedApplication.userEmail}
                  </span>
                  ? This action cannot be undone.
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelAction}
                    className="flex-1 px-4 py-2 text-lg font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmAction}
                    className={`flex-1 px-4 py-2 text-lg font-medium text-white rounded-lg transition-colors duration-200 ${
                      modalAction === "reject"
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {modalAction === "reject" ? "Reject" : "Approve"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KYCApproval;

"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Eye,
  Download,
  Calendar,
  Clock,
  MapPin,
  User,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  RefreshCw,
  FileText,
  Phone,
  Mail,
  Building,
} from "lucide-react";
import { useAtom } from "jotai";
import { userDataAtom } from "@/utils/atom";
import { supabase } from "@/lib/supabase/supabaseClient";
import { onToast } from "@/components/Toast";
import { useRouter } from "next/navigation";

interface PaymentTransaction {
  id: number;
  transactionId: string;
  type: "send" | "receive";
  amount: number;
  currency: string;
  recipient: {
    name: string;
    email: string;
    phone: string;
    bankName: string;
    bankAccount: string;
    country: string;
  };
  sender: {
    name: string;
    email: string;
    phone: string;
  };
  status: "completed" | "pending" | "failed" | "processing";
  date: string;
  estimatedDelivery: string;
  fees: number;
  exchangeRate: number;
  notes: string;
  trackingSteps: {
    step: string;
    status: "completed" | "pending" | "failed";
    date: string;
    description: string;
  }[];
}

const mockTransactions: PaymentTransaction[] = [
  {
    id: 1,
    transactionId: "TXN-2024-001",
    type: "send",
    amount: 500,
    currency: "USD",
    recipient: {
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 555-1234",
      bankName: "Bank of America",
      bankAccount: "1234567890",
      country: "USA",
    },
    sender: {
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+44 20 7946 0958",
    },
    status: "completed",
    date: "2024-01-15T10:30:00Z",
    estimatedDelivery: "2024-01-16T14:00:00Z",
    fees: 5.5,
    exchangeRate: 1.0,
    notes: "Payment for services rendered",
    trackingSteps: [
      {
        step: "Payment Initiated",
        status: "completed",
        date: "2024-01-15T10:30:00Z",
        description: "Payment request received and validated",
      },
      {
        step: "Processing",
        status: "completed",
        date: "2024-01-15T11:15:00Z",
        description: "Payment is being processed by our system",
      },
      {
        step: "Bank Transfer",
        status: "completed",
        date: "2024-01-15T14:20:00Z",
        description: "Funds transferred to recipient bank",
      },
      {
        step: "Delivered",
        status: "completed",
        date: "2024-01-16T13:45:00Z",
        description: "Payment successfully delivered to recipient",
      },
    ],
  },
  {
    id: 2,
    transactionId: "TXN-2024-002",
    type: "receive",
    amount: 1200,
    currency: "EUR",
    recipient: {
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+44 20 7946 0958",
      bankName: "HSBC",
      bankAccount: "9876543210",
      country: "UK",
    },
    sender: {
      name: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1 555-9876",
    },
    status: "pending",
    date: "2024-01-14T09:15:00Z",
    estimatedDelivery: "2024-01-17T16:00:00Z",
    fees: 0,
    exchangeRate: 0.85,
    notes: "Monthly salary payment",
    trackingSteps: [
      {
        step: "Payment Received",
        status: "completed",
        date: "2024-01-14T09:15:00Z",
        description: "Payment received from sender",
      },
      {
        step: "Verification",
        status: "completed",
        date: "2024-01-14T10:30:00Z",
        description: "Payment details verified and approved",
      },
      {
        step: "Processing",
        status: "pending",
        date: "2024-01-15T08:00:00Z",
        description: "Payment is being processed",
      },
      {
        step: "Delivery",
        status: "pending",
        date: "",
        description: "Awaiting delivery to your account",
      },
    ],
  },
  {
    id: 3,
    transactionId: "TXN-2024-003",
    type: "send",
    amount: 300,
    currency: "GBP",
    recipient: {
      name: "Sarah Wilson",
      email: "sarah@example.com",
      phone: "+44 20 7946 1234",
      bankName: "Barclays",
      bankAccount: "1122334455",
      country: "UK",
    },
    sender: {
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+44 20 7946 0958",
    },
    status: "processing",
    date: "2024-01-13T16:45:00Z",
    estimatedDelivery: "2024-01-15T12:00:00Z",
    fees: 3.25,
    exchangeRate: 0.79,
    notes: "Gift payment",
    trackingSteps: [
      {
        step: "Payment Initiated",
        status: "completed",
        date: "2024-01-13T16:45:00Z",
        description: "Payment request received and validated",
      },
      {
        step: "Processing",
        status: "completed",
        date: "2024-01-13T17:20:00Z",
        description: "Payment is being processed by our system",
      },
      {
        step: "Bank Transfer",
        status: "pending",
        date: "2024-01-14T09:00:00Z",
        description: "Preparing bank transfer",
      },
      {
        step: "Delivered",
        status: "pending",
        date: "",
        description: "Awaiting delivery confirmation",
      },
    ],
  },
];

export default function TrackPaymentPage() {
  const [userData] = useAtom(userDataAtom);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] =
    useState<PaymentTransaction[]>(mockTransactions);
  const [selectedTransaction, setSelectedTransaction] =
    useState<PaymentTransaction | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (!userData && !notifiedRef.current) {
      onToast({ type: "info", message: "Please login to access this page." });
      notifiedRef.current = true;
      router.replace("/login");
    }
  }, [userData, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (!userData?.id) return;
      setLoading(true);

      // Simulate API calls
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setLoading(false);
    };

    fetchData();
  }, [userData]);

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.transactionId
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      transaction.recipient.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      transaction.sender.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20";
      case "pending":
        return "text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20";
      case "processing":
        return "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20";
      case "failed":
        return "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20";
      default:
        return "text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "processing":
        return <Loader2 className="h-4 w-4 animate-spin" />;
      case "failed":
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const handleViewDetails = (transaction: PaymentTransaction) => {
    setSelectedTransaction(transaction);
    setModalOpen(true);
  };

  return (
    <div
      id="track-payment"
      className="relative z-10 overflow-hidden flex justify-center pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl px-4"
      >
        {/* Header Section */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 mb-4"
          >
            Track Payments
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 dark:text-gray-300 text-lg"
          >
            Monitor your payment transactions and track their progress
          </motion.p>
        </div>

        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-6"
        >
          <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by transaction ID or recipient..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 rounded-lg"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="failed">Failed</option>
                  </select>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-emerald-600 dark:text-emerald-400"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Transactions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Payment History
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="flex justify-center items-center py-20">
                  <Loader2 className="h-12 w-12 animate-spin text-emerald-500" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Transaction ID
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Recipient/Sender
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {filteredTransactions.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-center py-10 text-gray-400 text-lg"
                          >
                            No transactions found.
                          </td>
                        </tr>
                      ) : (
                        filteredTransactions.map((transaction, index) => (
                          <motion.tr
                            key={transaction.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.5,
                              delay: 1 + index * 0.1,
                            }}
                            className="hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                {transaction.transactionId}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                {transaction.type === "send" ? (
                                  <ArrowUpRight className="h-4 w-4 text-red-500" />
                                ) : (
                                  <ArrowDownLeft className="h-4 w-4 text-green-500" />
                                )}
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
                                  {transaction.type}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-bold text-gray-900 dark:text-gray-100">
                                {transaction.amount.toLocaleString()}{" "}
                                {transaction.currency}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">
                                {transaction.type === "send"
                                  ? transaction.recipient.name
                                  : transaction.sender.name}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {transaction.type === "send"
                                  ? transaction.recipient.country
                                  : transaction.sender.email}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">
                                {new Date(
                                  transaction.date,
                                ).toLocaleDateString()}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(
                                  transaction.date,
                                ).toLocaleTimeString()}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}
                              >
                                {getStatusIcon(transaction.status)}
                                {transaction.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleViewDetails(transaction)}
                                className="text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/20"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                            </td>
                          </motion.tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Transaction Details Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedTransaction && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Transaction Details
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  {/* Transaction Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                          Transaction Info
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Transaction ID:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {selectedTransaction.transactionId}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Type:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100 capitalize">
                              {selectedTransaction.type}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Amount:
                            </span>
                            <span className="font-bold text-gray-900 dark:text-gray-100">
                              {selectedTransaction.amount.toLocaleString()}{" "}
                              {selectedTransaction.currency}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Fees:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              ${selectedTransaction.fees.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Exchange Rate:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {selectedTransaction.exchangeRate}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                          Timeline
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Initiated:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {new Date(
                                selectedTransaction.date,
                              ).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Estimated Delivery:
                            </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {new Date(
                                selectedTransaction.estimatedDelivery,
                              ).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">
                              Status:
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedTransaction.status)}`}
                            >
                              {getStatusIcon(selectedTransaction.status)}
                              {selectedTransaction.status}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recipient/Sender Details */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        {selectedTransaction.type === "send"
                          ? "Recipient Details"
                          : "Sender Details"}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Name:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {selectedTransaction.type === "send"
                                ? selectedTransaction.recipient.name
                                : selectedTransaction.sender.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Email:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {selectedTransaction.type === "send"
                                ? selectedTransaction.recipient.email
                                : selectedTransaction.sender.email}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Phone:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {selectedTransaction.type === "send"
                                ? selectedTransaction.recipient.phone
                                : selectedTransaction.sender.phone}
                            </span>
                          </div>
                        </div>
                        {selectedTransaction.type === "send" && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                Bank:
                              </span>
                              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {selectedTransaction.recipient.bankName}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CreditCard className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                Account:
                              </span>
                              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {selectedTransaction.recipient.bankAccount}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                Country:
                              </span>
                              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {selectedTransaction.recipient.country}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Tracking Steps */}
                  <Card>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Tracking Progress
                      </h3>
                      <div className="space-y-4">
                        {selectedTransaction.trackingSteps.map(
                          (step, index) => (
                            <div key={index} className="flex items-start gap-4">
                              <div
                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                                  step.status === "completed"
                                    ? "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                                    : step.status === "pending"
                                      ? "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400"
                                      : "bg-gray-100 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400"
                                }`}
                              >
                                {step.status === "completed" ? (
                                  <CheckCircle className="h-4 w-4" />
                                ) : step.status === "pending" ? (
                                  <Clock className="h-4 w-4" />
                                ) : (
                                  <XCircle className="h-4 w-4" />
                                )}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                                  {step.step}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {step.description}
                                </p>
                                {step.date && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    {new Date(step.date).toLocaleString()}
                                  </p>
                                )}
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Notes */}
                  {selectedTransaction.notes && (
                    <Card>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                          Notes
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedTransaction.notes}
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
    </div>
  );
}

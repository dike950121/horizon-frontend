"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  CreditCard,
  Banknote,
  Loader2,
  RefreshCw,
  Shield,
  Clock,
  Calendar,
} from "lucide-react";
import { useAtom } from "jotai";
import { userDataAtom } from "@/utils/atom";
import { supabase } from "@/lib/supabase/supabaseClient";
import { onToast } from "@/components/Toast";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Transaction {
  id: number;
  type: "send" | "receive";
  amount: number;
  currency: string;
  recipient: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

interface Balance {
  currency: string;
  amount: number;
  flag: string;
}

const mockTransactions: Transaction[] = [
  {
    id: 1,
    type: "send",
    amount: 500,
    currency: "USD",
    recipient: "John Doe",
    date: "2024-01-15",
    status: "completed",
  },
  {
    id: 2,
    type: "receive",
    amount: 1200,
    currency: "USD",
    recipient: "Jane Smith",
    date: "2024-01-14",
    status: "completed",
  },
  {
    id: 3,
    type: "send",
    amount: 300,
    currency: "USD",
    recipient: "Mike Johnson",
    date: "2024-01-13",
    status: "pending",
  },
];

const mockBalances: Balance[] = [
  { currency: "USD", amount: 2500.0, flag: "https://flagcdn.com/w320/us.png" },
  { currency: "EUR", amount: 1800.5, flag: "https://flagcdn.com/w320/eu.png" },
  { currency: "GBP", amount: 950.75, flag: "https://flagcdn.com/w320/gb.png" },
];

export default function AmountPage() {
  const [userData] = useAtom(userDataAtom);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [balances, setBalances] = useState<Balance[]>(mockBalances);
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [transferAmount, setTransferAmount] = useState("");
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

  const totalBalance = balances.reduce(
    (sum, balance) => sum + balance.amount,
    0,
  );
  const selectedBalance = balances.find((b) => b.currency === selectedCurrency);

  const handleTransfer = () => {
    if (transferAmount && parseFloat(transferAmount) > 0) {
      onToast({
        type: "success",
        message: `Transfer initiated for ${transferAmount} ${selectedCurrency}`,
      });
      setTransferAmount("");
    }
  };

  return (
    <div
      id="amount"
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
            Account Overview
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 dark:text-gray-300 text-lg"
          >
            Manage your funds and track your transactions
          </motion.p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-emerald-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Total Balance Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="lg:col-span-3"
            >
              <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Total Balance</h2>
                      <p className="text-4xl font-extrabold">
                        ${totalBalance.toLocaleString()}
                      </p>
                      <p className="text-emerald-100 mt-2">
                        Across all currencies
                      </p>
                    </div>
                    <div className="text-right">
                      <Wallet className="h-16 w-16 text-emerald-200" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Currency Balances */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="lg:col-span-2"
            >
              <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Currency Balances
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {balances.map((balance, index) => (
                    <motion.div
                      key={balance.currency}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedCurrency === balance.currency
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-emerald-300"
                      }`}
                      onClick={() => setSelectedCurrency(balance.currency)}
                    >
                      <div className="flex items-center gap-4">
                        <Image
                          src={balance.flag}
                          alt={balance.currency}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                            {balance.currency}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {balance.amount.toLocaleString()} {balance.currency}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-gray-100">
                          ${(balance.amount * 1.2).toFixed(2)}
                        </p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400">
                          USD equivalent
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Transfer */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl h-fit">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    Quick Transfer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Amount ({selectedCurrency})
                    </label>
                    <Input
                      type="number"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="0.00"
                      className="rounded-lg"
                    />
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>
                      Available: {selectedBalance?.amount.toLocaleString()}{" "}
                      {selectedCurrency}
                    </p>
                  </div>
                  <Button
                    onClick={handleTransfer}
                    className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Transfer Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="lg:col-span-3"
            >
              <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      Recent Transactions
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-emerald-600 dark:text-emerald-400"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transactions.map((transaction, index) => (
                      <motion.div
                        key={transaction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-emerald-300 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-3 rounded-full ${
                              transaction.type === "send"
                                ? "bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                                : "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                            }`}
                          >
                            {transaction.type === "send" ? (
                              <ArrowUpRight className="h-5 w-5" />
                            ) : (
                              <ArrowDownLeft className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {transaction.type === "send"
                                ? "Sent to"
                                : "Received from"}{" "}
                              {transaction.recipient}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-bold ${
                              transaction.type === "send"
                                ? "text-red-600 dark:text-red-400"
                                : "text-green-600 dark:text-green-400"
                            }`}
                          >
                            {transaction.type === "send" ? "-" : "+"}
                            {transaction.amount} {transaction.currency}
                          </p>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              transaction.status === "completed"
                                ? "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                                : transaction.status === "pending"
                                  ? "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400"
                                  : "bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

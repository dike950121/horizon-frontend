"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle, ArrowRight } from "lucide-react";

const statuses = [
  {
    id: "initiated",
    name: "Transfer Initiated",
    description: "Your transfer has been initiated",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    id: "processing",
    name: "Processing",
    description: "Your transfer is being processed",
    icon: <Clock className="w-6 h-6" />,
  },
  {
    id: "completed",
    name: "Completed",
    description: "Transfer has been completed",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
  {
    id: "failed",
    name: "Failed",
    description: "Transfer failed",
    icon: <AlertCircle className="w-6 h-6" />,
  },
];

const TrackPaymentPage = () => {
  const [currentStatus, setCurrentStatus] = useState("initiated");
  const [transferDetails, setTransferDetails] = useState({
    id: "TRF123456789",
    amount: "1,000.00",
    recipient: "John Doe",
    date: "2024-03-15 14:30",
    paymentMethod: "Credit Card",
    deliveryOption: "Instant Transfer",
  });

  // Simulate status updates
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentStatus("processing");
    }, 3000);

    const timer2 = setTimeout(() => {
      setCurrentStatus("completed");
    }, 6000);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  const getStatusIndex = (status: string) => {
    return statuses.findIndex((s) => s.id === status);
  };

  return (
    <div
      id="track"
      className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
    >
      {" "}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Track Your Transfer
            </h1>

            {/* Transfer Details */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Transfer ID
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {transferDetails.id}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Amount
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    ${transferDetails.amount}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Recipient
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {transferDetails.recipient}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Date
                  </p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {transferDetails.date}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="space-y-8">
              {statuses.map((status, index) => {
                const isActive = getStatusIndex(currentStatus) >= index;
                const isCurrent = currentStatus === status.id;

                return (
                  <div key={status.id} className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        isActive
                          ? "bg-emerald-500 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                      }`}
                    >
                      {status.icon}
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-medium ${
                          isActive
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        {status.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {status.description}
                      </p>
                    </div>
                    {isCurrent && (
                      <div className="flex-shrink-0">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          Current
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex justify-between">
              <button
                onClick={() => window.history.back()}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                Back to Transfer
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                Download Receipt
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrackPaymentPage;

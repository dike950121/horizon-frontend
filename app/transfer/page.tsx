"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowRight,
  CreditCard,
  Wallet,
  Ban,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { ProtectedRoute } from "@/components/Auth/ProtectedRoute";

const paymentMethods = [
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: <CreditCard className="w-6 h-6" />,
    description: "Instant transfer with card",
  },
  {
    id: "wallet",
    name: "Digital Wallet",
    icon: <Wallet className="w-6 h-6" />,
    description: "Transfer to digital wallet",
  },
  {
    id: "bank",
    name: "Bank Transfer",
    icon: <Ban className="w-6 h-6" />,
    description: "Direct bank transfer",
  },
];

const deliveryOptions = [
  {
    id: "instant",
    name: "Instant Transfer",
    icon: <Clock className="w-6 h-6" />,
    description: "Delivery within minutes",
    fee: 2.99,
  },
  {
    id: "standard",
    name: "Standard Transfer",
    icon: <CheckCircle2 className="w-6 h-6" />,
    description: "Delivery within 1-2 business days",
    fee: 0,
  },
];

const TransferPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    recipientName: "",
    amount: "",
    paymentMethod: "",
    deliveryOption: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaymentMethodSelect = (methodId: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: methodId,
    }));
  };

  const handleDeliveryOptionSelect = (optionId: string) => {
    setFormData((prev) => ({
      ...prev,
      deliveryOption: optionId,
    }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.recipientName) {
      toast.error("Please enter recipient name");
      return;
    }
    if (step === 1 && !formData.amount) {
      toast.error("Please enter amount");
      return;
    }
    if (step === 2 && !formData.paymentMethod) {
      toast.error("Please select a payment method");
      return;
    }
    if (step === 3 && !formData.deliveryOption) {
      toast.error("Please select a delivery option");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      // Here you would typically make an API call to process the transfer
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Transfer initiated successfully");
      router.push("/transfer/track");
    } catch (error) {
      toast.error("Failed to process transfer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute requireAuth={true} redirectTo="/login">
      <div
        id="transfer"
        className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
      >
      {" "}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div
                  key={stepNumber}
                  className={`flex items-center ${
                    stepNumber < 4 ? "flex-1" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step >= stepNumber
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                    }`}
                  >
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        step > stepNumber
                          ? "bg-emerald-500"
                          : "bg-gray-200 dark:bg-gray-700"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>Recipient</span>
              <span>Payment</span>
              <span>Delivery</span>
              <span>Confirm</span>
            </div>
          </div>

          {/* Form Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Enter Recipient Details
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    name="recipientName"
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter recipient name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-2 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full pl-8 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Select Payment Method
                </h2>
                <div className="grid gap-4">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => handlePaymentMethodSelect(method.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.paymentMethod === method.id
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-emerald-500"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-lg ${
                            formData.paymentMethod === method.id
                              ? "bg-emerald-500 text-white"
                              : "bg-gray-100 dark:bg-gray-700 text-gray-500"
                          }`}
                        >
                          {method.icon}
                        </div>
                        <div className="text-left">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {method.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Choose Delivery Option
                </h2>
                <div className="grid gap-4">
                  {deliveryOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleDeliveryOptionSelect(option.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.deliveryOption === option.id
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-emerald-500"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-lg ${
                            formData.deliveryOption === option.id
                              ? "bg-emerald-500 text-white"
                              : "bg-gray-100 dark:bg-gray-700 text-gray-500"
                          }`}
                        >
                          {option.icon}
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {option.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {option.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {option.fee > 0 ? `$${option.fee}` : "Free"}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Confirm Transfer
                </h2>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Recipient
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formData.recipientName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Amount
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${formData.amount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Payment Method
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {paymentMethods.find(
                        (m) => m.id === formData.paymentMethod,
                      )?.name || ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Delivery Option
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {deliveryOptions.find(
                        (o) => o.id === formData.deliveryOption,
                      )?.name || ""}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 dark:border-gray-600 pt-4">
                    <span className="text-gray-500 dark:text-gray-400">
                      Total
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      $
                      {(
                        parseFloat(formData.amount) +
                        (deliveryOptions.find(
                          (o) => o.id === formData.deliveryOption,
                        )?.fee || 0)
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-end">
              {step < 4 ? (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Processing..." : "Confirm Transfer"}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
};

export default TransferPage;

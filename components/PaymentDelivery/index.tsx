"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Shield,
  Zap,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProgressSteps from "./ProgressSteps";
import RecipientForm from "./RecipientForm";
import PaymentMethodSelector from "./PaymentMethodSelector";
import DeliveryOptionSelector from "./DeliveryOptionSelector";
import CardDetailsForm from "./CardDetailsForm";
import PaymentConfirmation from "./PaymentConfirmation";
import { paymentMethods, deliveryOptions } from "./data";

const PaymentDelivery = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    recipientPhone: "",
    recipientAddress: "",
    amount: "",
    currency: "USD",
    paymentMethod: "",
    deliveryOption: "",
    scheduledDate: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardholderName: "",
    showCardDetails: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [selectedDeliveryOption, setSelectedDeliveryOption] = useState(null);

  // Calculate fees and totals
  const calculateFees = () => {
    const amount = parseFloat(formData.amount) || 0;
    const paymentFee =
      selectedPaymentMethod?.fee === "Free" || !selectedPaymentMethod?.fee
        ? 0
        : selectedPaymentMethod?.fee === "2.5%"
          ? amount * 0.025
          : selectedPaymentMethod?.fee === "1.5%"
            ? amount * 0.015
            : selectedPaymentMethod?.fee === "1%"
              ? amount * 0.01
              : 0;
    const deliveryFee = selectedDeliveryOption?.fee || 0;
    return {
      paymentFee,
      deliveryFee,
      total: amount + paymentFee + deliveryFee,
    };
  };

  const fees = calculateFees();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaymentMethodSelect = (method) => {
    setSelectedPaymentMethod(method);
    setFormData((prev) => ({
      ...prev,
      paymentMethod: method.id,
    }));
  };

  const handleDeliveryOptionSelect = (option) => {
    setSelectedDeliveryOption(option);
    setFormData((prev) => ({
      ...prev,
      deliveryOption: option.id,
    }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 3000));
      toast.success(
        "Payment processed successfully! Your transfer is being processed.",
      );
      router.push("/track-payment");
    } catch (error) {
      toast.error("Payment failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <RecipientForm
            formData={formData}
            handleInputChange={handleInputChange}
          />
        );
      case 2:
        return (
          <PaymentMethodSelector
            selectedMethod={formData.paymentMethod}
            onMethodSelect={handlePaymentMethodSelect}
          />
        );
      case 3:
        return (
          <DeliveryOptionSelector
            selectedOption={formData.deliveryOption}
            onOptionSelect={handleDeliveryOptionSelect}
          />
        );
      case 4:
        return (
          <CardDetailsForm
            formData={formData}
            handleInputChange={handleInputChange}
            formatCardNumber={formatCardNumber}
            setFormData={setFormData}
          />
        );
      case 5:
        return (
          <PaymentConfirmation
            formData={formData}
            selectedPaymentMethod={selectedPaymentMethod}
            selectedDeliveryOption={selectedDeliveryOption}
            fees={fees}
            onConfirm={handleSubmit}
            onBack={handleBack}
            isLoading={isLoading}
          />
        );
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.recipientName && formData.recipientEmail && formData.amount
        );
      case 2:
        return formData.paymentMethod;
      case 3:
        return formData.deliveryOption;
      case 4:
        return (
          formData.cardNumber.replace(/\s/g, "").length >= 16 &&
          formData.cardExpiry &&
          formData.cardCvv &&
          formData.cardholderName
        );
      default:
        return true;
    }
  };

  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      text: "Bank-Level Security",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      text: "Instant Processing",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Global Coverage",
    },
  ];

  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      {/* Background Elements */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div> */}

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-6xl"
            >
              Secure Money Transfer
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12 text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl max-w-3xl mx-auto"
            >
              Complete your money transfer with our secure and efficient
              platform. Send money anywhere, anytime with just a few simple
              steps.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 justify-center"
            >
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                    {feature.icon}
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <ProgressSteps currentStep={currentStep} />
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-12"
          >
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-2xl">
              <CardContent className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderStep()}
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                {currentStep < 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
                  >
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      disabled={currentStep === 1}
                      className="px-8 py-4 text-lg font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-5 h-5 mr-2" />
                      Back
                    </Button>

                    <Button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="px-10 py-4 text-lg font-semibold bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-xl hover:from-emerald-500 hover:to-emerald-400 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {currentStep === 4 ? "Review & Confirm" : "Continue"}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDelivery;

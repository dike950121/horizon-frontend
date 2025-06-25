import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  DollarSign,
  MapPin,
  CreditCard,
  Shield,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PaymentMethod, DeliveryOption, Fees, FormData } from "./types";

interface PaymentConfirmationProps {
  formData: FormData;
  selectedPaymentMethod: PaymentMethod | null;
  selectedDeliveryOption: DeliveryOption | null;
  fees: Fees;
  onConfirm: () => void;
  onBack: () => void;
  isLoading: boolean;
}

const PaymentConfirmation = ({
  formData,
  selectedPaymentMethod,
  selectedDeliveryOption,
  fees,
  onConfirm,
  onBack,
  isLoading,
}: PaymentConfirmationProps) => {
  const formatCardNumber = (cardNumber: string) => {
    return `**** **** **** ${cardNumber.slice(-4)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-12"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl mb-6 shadow-lg"
        >
          <CheckCircle className="w-8 h-8 text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Review & Confirm
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Please review your payment details before confirming. Your transfer
          will be processed securely.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Payment Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 border border-emerald-200/50 dark:border-emerald-800/50 shadow-xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-800/50 rounded-xl">
                  <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
                  Payment Summary
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-4 border-b border-emerald-200/50 dark:border-emerald-800/50">
                  <span className="text-emerald-700 dark:text-emerald-300 font-medium">
                    Transfer Amount:
                  </span>
                  <span className="text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                    ${parseFloat(formData.amount).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3">
                  <span className="text-emerald-700 dark:text-emerald-300">
                    Payment Fee:
                  </span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                    ${fees.paymentFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3">
                  <span className="text-emerald-700 dark:text-emerald-300">
                    Delivery Fee:
                  </span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                    ${fees.deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-emerald-200/50 dark:border-emerald-800/50">
                  <span className="text-lg font-bold text-emerald-800 dark:text-emerald-200">
                    Total Amount:
                  </span>
                  <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    ${fees.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recipient Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200/50 dark:border-blue-800/50 shadow-xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 dark:bg-blue-800/50 rounded-xl">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">
                  Recipient Details
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-blue-700 dark:text-blue-300 font-medium">
                    Name:
                  </span>
                  <span className="font-semibold text-blue-800 dark:text-blue-200">
                    {formData.recipientName}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-blue-700 dark:text-blue-300 font-medium">
                    Email:
                  </span>
                  <span className="font-semibold text-blue-800 dark:text-blue-200">
                    {formData.recipientEmail}
                  </span>
                </div>

                {formData.recipientPhone && (
                  <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                    <span className="text-blue-700 dark:text-blue-300 font-medium">
                      Phone:
                    </span>
                    <span className="font-semibold text-blue-800 dark:text-blue-200">
                      {formData.recipientPhone}
                    </span>
                  </div>
                )}

                {formData.recipientAddress && (
                  <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                    <span className="text-blue-700 dark:text-blue-300 font-medium">
                      Address:
                    </span>
                    <span className="font-semibold text-blue-800 dark:text-blue-200">
                      {formData.recipientAddress}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200/50 dark:border-purple-800/50 shadow-xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 dark:bg-purple-800/50 rounded-xl">
                  <CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-purple-800 dark:text-purple-200">
                  Payment Method
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-purple-700 dark:text-purple-300 font-medium">
                    Card:
                  </span>
                  <span className="font-semibold text-purple-800 dark:text-purple-200">
                    {formatCardNumber(formData.cardNumber)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-purple-700 dark:text-purple-300 font-medium">
                    Cardholder:
                  </span>
                  <span className="font-semibold text-purple-800 dark:text-purple-200">
                    {formData.cardholderName}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-purple-700 dark:text-purple-300 font-medium">
                    Method:
                  </span>
                  <span className="font-semibold text-purple-800 dark:text-purple-200 capitalize">
                    {selectedPaymentMethod
                      ? selectedPaymentMethod.name
                      : formData.paymentMethod.replace("-", " ")}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Delivery Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200/50 dark:border-orange-800/50 shadow-xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-orange-100 dark:bg-orange-800/50 rounded-xl">
                  <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-orange-800 dark:text-orange-200">
                  Delivery Information
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-orange-700 dark:text-orange-300 font-medium">
                    Option:
                  </span>
                  <span className="font-semibold text-orange-800 dark:text-orange-200 capitalize">
                    {selectedDeliveryOption
                      ? selectedDeliveryOption.name
                      : formData.deliveryOption.replace("-", " ")}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/30 rounded-xl">
                  <span className="text-orange-700 dark:text-orange-300 font-medium">
                    Estimated Time:
                  </span>
                  <span className="font-semibold text-orange-800 dark:text-orange-200">
                    {selectedDeliveryOption
                      ? selectedDeliveryOption.time
                      : formData.deliveryOption === "instant"
                        ? "Immediate"
                        : formData.deliveryOption === "express"
                          ? "2-4 hours"
                          : "1-2 business days"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Important Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-900/20 dark:to-amber-800/20 rounded-2xl p-8 border border-amber-200/50 dark:border-amber-800/50"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-800/50 rounded-xl flex-shrink-0">
            <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-amber-800 dark:text-amber-200">
            <h3 className="font-bold mb-3 text-xl">Important Information</h3>
            <p className="leading-relaxed text-amber-700 dark:text-amber-300">
              By confirming this payment, you agree to our terms of service and
              privacy policy. Your payment will be processed securely and
              you&apos;ll receive a confirmation email with tracking details.
              All transactions are protected by our advanced security measures.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="flex flex-col sm:flex-row gap-6 justify-center"
      >
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isLoading}
          className="px-10 py-4 text-lg font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back to Edit
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          className="px-10 py-4 text-lg font-semibold bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-xl hover:from-emerald-500 hover:to-emerald-400 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing Payment...
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5" />
              Confirm Payment
            </div>
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default PaymentConfirmation;

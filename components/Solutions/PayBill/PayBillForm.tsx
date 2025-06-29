import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CreditCard,
  Building2,
  Calendar,
  DollarSign,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const billTypes = [
  { value: "electricity", label: "Electricity Bill" },
  { value: "water", label: "Water Bill" },
  { value: "gas", label: "Gas Bill" },
  { value: "internet", label: "Internet & Phone" },
  { value: "cable", label: "Cable TV" },
  { value: "insurance", label: "Insurance" },
  { value: "credit-card", label: "Credit Card" },
  { value: "loan", label: "Loan Payment" },
  { value: "other", label: "Other" },
];

const paymentMethods = [
  { value: "credit-card", label: "Credit Card", icon: "💳" },
  { value: "debit-card", label: "Debit Card", icon: "💳" },
  { value: "bank-transfer", label: "Bank Transfer", icon: "🏦" },
  { value: "digital-wallet", label: "Digital Wallet", icon: "📱" },
];

const PayBillForm = () => {
  const [formData, setFormData] = useState({
    billType: "",
    accountNumber: "",
    amount: "",
    dueDate: "",
    paymentMethod: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (
      step === 1 &&
      formData.billType &&
      formData.accountNumber &&
      formData.amount
    ) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      billType: "",
      accountNumber: "",
      amount: "",
      dueDate: "",
      paymentMethod: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
    });
    setStep(1);
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-20"
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="text-3xl font-bold text-emerald-700 dark:text-emerald-300 mb-4">
              Payment Successful!
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Your bill payment has been processed successfully. You will
              receive a confirmation email shortly.
            </p>
            <Button
              onClick={resetForm}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-3 rounded-xl"
            >
              Pay Another Bill
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <section className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Pay Your Bills
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Quick, secure, and convenient bill payments. Fill out the form below
          to get started.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
            <CardTitle className="text-2xl font-bold flex items-center gap-3">
              <Building2 className="w-6 h-6" />
              Bill Payment Form
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= 1
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  1
                </div>
                <div
                  className={`w-16 h-1 mx-2 ${step >= 2 ? "bg-emerald-500" : "bg-gray-300"}`}
                ></div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= 2
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  2
                </div>
              </div>
            </div>

            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label
                      htmlFor="billType"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Bill Type
                    </Label>
                    <Select
                      value={formData.billType}
                      onValueChange={(value) =>
                        handleInputChange("billType", value)
                      }
                    >
                      <SelectTrigger className="mt-2 h-12 text-lg">
                        <SelectValue placeholder="Select bill type" />
                      </SelectTrigger>
                      <SelectContent>
                        {billTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="accountNumber"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Account Number
                    </Label>
                    <Input
                      id="accountNumber"
                      type="text"
                      placeholder="Enter account number"
                      value={formData.accountNumber}
                      onChange={(e) =>
                        handleInputChange("accountNumber", e.target.value)
                      }
                      className="mt-2 h-12 text-lg"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="amount"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Amount
                    </Label>
                    <div className="relative mt-2">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={(e) =>
                          handleInputChange("amount", e.target.value)
                        }
                        className="pl-10 h-12 text-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="dueDate"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Due Date
                    </Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) =>
                        handleInputChange("dueDate", e.target.value)
                      }
                      className="mt-2 h-12 text-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <Button
                    onClick={handleNext}
                    disabled={
                      !formData.billType ||
                      !formData.accountNumber ||
                      !formData.amount
                    }
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-3 rounded-xl text-lg disabled:opacity-50"
                  >
                    Next <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label
                      htmlFor="paymentMethod"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Payment Method
                    </Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(value) =>
                        handleInputChange("paymentMethod", value)
                      }
                    >
                      <SelectTrigger className="mt-2 h-12 text-lg">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentMethods.map((method) => (
                          <SelectItem key={method.value} value={method.value}>
                            <span className="flex items-center gap-2">
                              <span>{method.icon}</span>
                              {method.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="cardNumber"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={(e) =>
                        handleInputChange("cardNumber", e.target.value)
                      }
                      className="mt-2 h-12 text-lg"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="expiryDate"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      Expiry Date
                    </Label>
                    <Input
                      id="expiryDate"
                      type="text"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={(e) =>
                        handleInputChange("expiryDate", e.target.value)
                      }
                      className="mt-2 h-12 text-lg"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="cvv"
                      className="text-lg font-semibold text-gray-700 dark:text-gray-300"
                    >
                      CVV
                    </Label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => handleInputChange("cvv", e.target.value)}
                      className="mt-2 h-12 text-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-6">
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 font-bold px-8 py-3 rounded-xl text-lg"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={
                      isProcessing ||
                      !formData.paymentMethod ||
                      !formData.cardNumber
                    }
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-3 rounded-xl text-lg disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Processing...
                      </div>
                    ) : (
                      <>
                        Pay ${formData.amount || "0.00"}
                        <CreditCard className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PayBillForm;

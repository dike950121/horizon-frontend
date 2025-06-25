import { motion } from "framer-motion";
import {
  CreditCard,
  Eye,
  EyeOff,
  Shield,
  Lock,
  CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { securityFeatures } from "./data";

interface CardDetailsFormProps {
  formData: {
    cardNumber: string;
    cardExpiry: string;
    cardCvv: string;
    cardholderName: string;
    showCardDetails: boolean;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formatCardNumber: (value: string) => string;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const CardDetailsForm = ({
  formData,
  handleInputChange,
  formatCardNumber,
  setFormData,
}: CardDetailsFormProps) => {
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
          <CreditCard className="w-8 h-8 text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Payment Details
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Enter your payment card information securely. All data is encrypted
          and protected.
        </motion.p>
      </div>

      <Card className="bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="md:col-span-2 space-y-3"
            >
              <Label
                htmlFor="cardNumber"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Card Number *
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <CreditCard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="cardNumber"
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={(e) => {
                    const formatted = formatCardNumber(e.target.value);
                    setFormData((prev) => ({
                      ...prev,
                      cardNumber: formatted,
                    }));
                  }}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-3"
            >
              <Label
                htmlFor="cardExpiry"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Expiry Date *
              </Label>
              <Input
                id="cardExpiry"
                type="text"
                name="cardExpiry"
                value={formData.cardExpiry}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 4) {
                    const formatted =
                      value.length > 2
                        ? `${value.slice(0, 2)}/${value.slice(2)}`
                        : value;
                    setFormData((prev) => ({
                      ...prev,
                      cardExpiry: formatted,
                    }));
                  }
                }}
                className="px-6 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                placeholder="MM/YY"
                maxLength={5}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="space-y-3"
            >
              <Label
                htmlFor="cardCvv"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                CVV *
              </Label>
              <div className="relative group">
                <Input
                  id="cardCvv"
                  type={formData.showCardDetails ? "text" : "password"}
                  name="cardCvv"
                  value={formData.cardCvv}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
                    setFormData((prev) => ({
                      ...prev,
                      cardCvv: value,
                    }));
                  }}
                  className="pr-16 pl-6 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="123"
                  maxLength={4}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      showCardDetails: !prev.showCardDetails,
                    }))
                  }
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {formData.showCardDetails ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="md:col-span-2 space-y-3"
            >
              <Label
                htmlFor="cardholderName"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Cardholder Name *
              </Label>
              <Input
                id="cardholderName"
                type="text"
                name="cardholderName"
                value={formData.cardholderName}
                onChange={handleInputChange}
                className="px-6 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                placeholder="Name as it appears on card"
              />
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Security Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-2xl p-8 border border-emerald-200/50 dark:border-emerald-800/50"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-800/50 rounded-xl">
            <Lock className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
            Advanced Security Features
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
              className="flex items-start gap-4 p-6 bg-white/50 dark:bg-gray-800/30 rounded-xl border border-emerald-200/30 dark:border-emerald-800/30"
            >
              <div className="p-3 bg-emerald-100 dark:bg-emerald-800/50 rounded-xl flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <div className="font-bold text-emerald-800 dark:text-emerald-200 text-lg mb-2">
                  {feature.title}
                </div>
                <div className="text-sm text-emerald-600 dark:text-emerald-300 leading-relaxed">
                  {feature.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Additional Security Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 border border-blue-200/50 dark:border-blue-800/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 dark:bg-blue-800/50 rounded-xl">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">
            Your Payment is Protected
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-200 dark:bg-blue-700/50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-semibold text-blue-800 dark:text-blue-200">
                PCI DSS Compliant
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-300">
                Meets highest security standards
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-200 dark:bg-blue-700/50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-semibold text-blue-800 dark:text-blue-200">
                Fraud Protection
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-300">
                24/7 monitoring and detection
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CardDetailsForm;

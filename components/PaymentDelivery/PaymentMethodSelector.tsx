import { motion } from "framer-motion";
import {
  CreditCard,
  Building2,
  Wallet,
  Shield,
  Zap,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { paymentMethods } from "./data";

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  onMethodSelect: (method: any) => void;
}

const PaymentMethodSelector = ({
  selectedMethod,
  onMethodSelect,
}: PaymentMethodSelectorProps) => {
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
          Choose Payment Method
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Select your preferred payment method. All options are secure and
          encrypted.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {paymentMethods.map((method, index) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
          >
            <Card
              className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                selectedMethod === method.id
                  ? "ring-2 ring-emerald-500 border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 shadow-xl"
                  : "hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-lg"
              }`}
              onClick={() => onMethodSelect(method)}
            >
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div
                    className={`p-6 rounded-2xl transition-all duration-300 ${
                      selectedMethod === method.id
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {method.icon}
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-white">
                      {method.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {method.description}
                    </p>
                  </div>

                  {method.features && (
                    <div className="w-full space-y-3">
                      <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                        <Shield className="w-4 h-4" />
                        <span>Key Features</span>
                      </div>
                      <ul className="space-y-2">
                        {method.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"
                          >
                            <div className="p-1 bg-emerald-100 dark:bg-emerald-800/50 rounded-full">
                              <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedMethod === method.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute top-4 right-4 p-2 bg-emerald-500 rounded-full"
                    >
                      <CheckCircle className="w-5 h-5 text-white" />
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Security Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 border border-blue-200/50 dark:border-blue-800/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 dark:bg-blue-800/50 rounded-xl">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">
            Secure Payment Processing
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-200 dark:bg-blue-700/50 rounded-lg">
              <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-semibold text-blue-800 dark:text-blue-200">
                PCI DSS Compliant
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-300">
                Highest security standards
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-200 dark:bg-blue-700/50 rounded-lg">
              <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-semibold text-blue-800 dark:text-blue-200">
                Instant Verification
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-300">
                Real-time fraud detection
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-200 dark:bg-blue-700/50 rounded-lg">
              <CreditCard className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-semibold text-blue-800 dark:text-blue-200">
                Encrypted Data
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-300">
                256-bit SSL encryption
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PaymentMethodSelector;

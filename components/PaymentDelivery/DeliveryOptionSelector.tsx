import { motion } from "framer-motion";
import { Clock, Zap, Calendar, Shield, CheckCircle, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { deliveryOptions } from "./data";

interface DeliveryOptionSelectorProps {
  selectedOption: string;
  onOptionSelect: (option: any) => void;
}

const DeliveryOptionSelector = ({
  selectedOption,
  onOptionSelect,
}: DeliveryOptionSelectorProps) => {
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
          <Truck className="w-8 h-8 text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Choose Delivery Speed
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Select how quickly you want your money to be delivered. Faster options
          may have additional fees.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {deliveryOptions.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
          >
            <Card
              className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 relative ${
                selectedOption === option.id
                  ? "ring-2 ring-emerald-500 border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 shadow-xl"
                  : "hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-lg"
              }`}
              onClick={() => onOptionSelect(option)}
            >
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div
                    className={`p-6 rounded-2xl transition-all duration-300 ${
                      selectedOption === option.id
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {option.icon}
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-white">
                      {option.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {option.description}
                    </p>
                  </div>

                  <div className="w-full space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          Delivery Time
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {option.deliveryTime}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          Security Level
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {option.security}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200/50 dark:border-emerald-800/50">
                      <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                        Fee
                      </span>
                      <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400">
                        {option.fee === 0
                          ? "Free"
                          : `$${option.fee.toFixed(2)}`}
                      </span>
                    </div>
                  </div>

                  {option.features && (
                    <div className="w-full space-y-3">
                      <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle className="w-4 h-4" />
                        <span>Included Features</span>
                      </div>
                      <ul className="space-y-2">
                        {option.features.map((feature, featureIndex) => (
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

                  {selectedOption === option.id && (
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

      {/* Delivery Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-gradient-to-r from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-800/20 rounded-2xl p-8 border border-orange-200/50 dark:border-orange-800/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-100 dark:bg-orange-800/50 rounded-xl">
            <Truck className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 className="text-xl font-bold text-orange-800 dark:text-orange-200">
            Delivery Information
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-200 dark:bg-orange-700/50 rounded-lg">
              <Zap className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="font-semibold text-orange-800 dark:text-orange-200">
                Instant Transfers
              </div>
              <div className="text-sm text-orange-600 dark:text-orange-300">
                Available 24/7
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-200 dark:bg-orange-700/50 rounded-lg">
              <Shield className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="font-semibold text-orange-800 dark:text-orange-200">
                Secure Delivery
              </div>
              <div className="text-sm text-orange-600 dark:text-orange-300">
                End-to-end encryption
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-200 dark:bg-orange-700/50 rounded-lg">
              <Clock className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="font-semibold text-orange-800 dark:text-orange-200">
                Real-time Tracking
              </div>
              <div className="text-sm text-orange-600 dark:text-orange-300">
                Monitor your transfer
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DeliveryOptionSelector;

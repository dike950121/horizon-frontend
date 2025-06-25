import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  DollarSign,
  MapPin,
  Shield,
  Zap,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

interface RecipientFormProps {
  formData: {
    recipientName: string;
    recipientEmail: string;
    recipientPhone: string;
    recipientAddress: string;
    amount: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RecipientForm = ({ formData, handleInputChange }: RecipientFormProps) => {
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
          <User className="w-8 h-8 text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Recipient Information
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Enter the details of the person receiving the money. We&apos;ll ensure
          secure and fast delivery.
        </motion.p>
      </div>

      <Card className="bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800 dark:to-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-3"
            >
              <Label
                htmlFor="recipientName"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Recipient Name *
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="recipientName"
                  type="text"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="Enter full name"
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
                htmlFor="recipientEmail"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Email Address *
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="recipientEmail"
                  type="email"
                  name="recipientEmail"
                  value={formData.recipientEmail}
                  onChange={handleInputChange}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="Enter email address"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="space-y-3"
            >
              <Label
                htmlFor="recipientPhone"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Phone Number
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="recipientPhone"
                  type="tel"
                  name="recipientPhone"
                  value={formData.recipientPhone}
                  onChange={handleInputChange}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="Enter phone number"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="space-y-3"
            >
              <Label
                htmlFor="amount"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Amount *
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="amount"
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="md:col-span-2 space-y-3"
            >
              <Label
                htmlFor="recipientAddress"
                className="text-base font-semibold text-gray-700 dark:text-gray-300"
              >
                Delivery Address
              </Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg group-focus-within:bg-emerald-200 dark:group-focus-within:bg-emerald-800/50 transition-colors duration-200">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <Input
                  id="recipientAddress"
                  type="text"
                  name="recipientAddress"
                  value={formData.recipientAddress}
                  onChange={handleInputChange}
                  className="pl-16 pr-4 py-4 text-lg border-2 border-gray-200 dark:border-gray-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 dark:focus:ring-emerald-400/10 transition-all duration-200"
                  placeholder="Enter delivery address (optional)"
                />
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Security Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-2xl p-8 border border-emerald-200/50 dark:border-emerald-800/50"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-800/50 rounded-xl">
            <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
            Your Information is Secure
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-200 dark:bg-emerald-700/50 rounded-lg">
              <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-semibold text-emerald-800 dark:text-emerald-200">
                256-bit Encryption
              </div>
              <div className="text-sm text-emerald-600 dark:text-emerald-300">
                Bank-level security
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-200 dark:bg-emerald-700/50 rounded-lg">
              <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-semibold text-emerald-800 dark:text-emerald-200">
                Instant Processing
              </div>
              <div className="text-sm text-emerald-600 dark:text-emerald-300">
                Real-time verification
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-200 dark:bg-emerald-700/50 rounded-lg">
              <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-semibold text-emerald-800 dark:text-emerald-200">
                Privacy Protected
              </div>
              <div className="text-sm text-emerald-600 dark:text-emerald-300">
                Your data is safe
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RecipientForm;

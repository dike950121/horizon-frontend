import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Shield,
  Lock,
  Eye,
  Smartphone,
  CreditCard,
  Globe,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const FraudAlertTips = () => {
  const securityTips = [
    {
      icon: <Lock className="w-5 h-5" />,
      title: "Strong Passwords",
      description:
        "Use unique, complex passwords for each account and enable two-factor authentication.",
      category: "Account Security",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: "Monitor Transactions",
      description:
        "Regularly review your account statements and set up transaction alerts.",
      category: "Monitoring",
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Secure Devices",
      description:
        "Keep your devices updated and use biometric authentication when available.",
      category: "Device Security",
    },
    {
      icon: <CreditCard className="w-5 h-5" />,
      title: "Card Protection",
      description:
        "Never share your card details and use virtual cards for online purchases.",
      category: "Payment Security",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Safe Browsing",
      description:
        "Only visit secure websites and avoid clicking on suspicious links.",
      category: "Online Safety",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Report Immediately",
      description:
        "Contact us immediately if you notice any suspicious activity on your account.",
      category: "Response",
    },
  ];

  const warningSigns = [
    "Unexpected account charges or withdrawals",
    "Emails asking for personal information",
    "Unsolicited calls about your account",
    "Unusual login locations or times",
    "Requests for urgent action or payment",
    "Offers that seem too good to be true",
  ];

  const emergencyContacts = [
    {
      title: "24/7 Fraud Hotline",
      number: "1-800-FRAUD-ALERT",
      description: "Immediate assistance for fraud reports",
    },
    {
      title: "Security Team",
      number: "1-800-SECURITY",
      description: "General security inquiries",
    },
    {
      title: "Emergency Response",
      number: "1-800-EMERGENCY",
      description: "Critical fraud situations",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Security Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                Security Best Practices
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4">
              {securityTips.map((tip, index) => (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex-shrink-0">
                    <div className="text-emerald-600 dark:text-emerald-400">
                      {tip.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {tip.title}
                      </h4>
                      <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-full">
                        {tip.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {tip.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Warning Signs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                Warning Signs
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {warningSigns.map((sign, index) => (
                <motion.div
                  key={sign}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="p-1 bg-red-100 dark:bg-red-900/30 rounded-full">
                    <CheckCircle className="w-3 h-3 text-red-600 dark:text-red-400" />
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {sign}
                  </span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Emergency Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                Emergency Contacts
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {emergencyContacts.map((contact, index) => (
                <motion.div
                  key={contact.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-200">
                      {contact.title}
                    </h4>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {contact.number}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-300">
                    {contact.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl border border-red-200/50 dark:border-red-800/50">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                <div>
                  <h4 className="font-semibold text-red-800 dark:text-red-200 mb-1">
                    Immediate Action Required
                  </h4>
                  <p className="text-sm text-red-600 dark:text-red-300">
                    If you suspect fraud, contact us immediately. Every minute
                    counts in preventing financial loss.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default FraudAlertTips;

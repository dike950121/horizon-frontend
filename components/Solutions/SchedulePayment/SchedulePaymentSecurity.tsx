import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Lock,
  Eye,
  Fingerprint,
  AlertTriangle,
  CheckCircle,
  Server,
  Key,
} from "lucide-react";

const securityFeatures = [
  {
    icon: <Shield className="w-8 h-8 text-white" />,
    title: "Bank-Level Security",
    description:
      "Your scheduled payments are protected with the same security measures used by major banks worldwide.",
    details: [
      "256-bit SSL encryption",
      "PCI DSS compliance",
      "SOC 2 Type II certified",
      "Regular security audits",
    ],
  },
  {
    icon: <Lock className="w-8 h-8 text-white" />,
    title: "Multi-Factor Authentication",
    description:
      "Enhanced security with multiple verification layers to protect your account and scheduled payments.",
    details: [
      "SMS verification codes",
      "Email confirmations",
      "Biometric authentication",
      "Device verification",
    ],
  },
  {
    icon: <Eye className="w-8 h-8 text-white" />,
    title: "Real-Time Monitoring",
    description:
      "24/7 monitoring systems detect and prevent fraudulent activities before they can affect your account.",
    details: [
      "AI-powered fraud detection",
      "Real-time transaction monitoring",
      "Suspicious activity alerts",
      "Instant account protection",
    ],
  },
  {
    icon: <Fingerprint className="w-8 h-8 text-white" />,
    title: "Biometric Security",
    description:
      "Advanced biometric authentication ensures only you can access and modify your scheduled payments.",
    details: [
      "Fingerprint recognition",
      "Facial recognition",
      "Voice authentication",
      "Behavioral analysis",
    ],
  },
  {
    icon: <Server className="w-8 h-8 text-white" />,
    title: "Secure Infrastructure",
    description:
      "Enterprise-grade infrastructure with redundant systems and disaster recovery protocols.",
    details: [
      "Redundant data centers",
      "Automatic failover",
      "Regular backups",
      "Disaster recovery",
    ],
  },
  {
    icon: <Key className="w-8 h-8 text-white" />,
    title: "Encrypted Data",
    description:
      "All your payment data is encrypted both in transit and at rest using industry-standard protocols.",
    details: [
      "End-to-end encryption",
      "AES-256 encryption",
      "Secure key management",
      "Data anonymization",
    ],
  },
];

const securityStats = [
  {
    value: "99.99%",
    label: "Uptime",
    description: "System reliability",
  },
  {
    value: "0",
    label: "Security Breaches",
    description: "Since launch",
  },
  {
    value: "256-bit",
    label: "Encryption",
    description: "Bank-level security",
  },
  {
    value: "24/7",
    label: "Monitoring",
    description: "Fraud protection",
  },
];

const SchedulePaymentSecurity = () => {
  return (
    <section className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Your Security is Our Priority
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          We understand that your financial information is sensitive.
          That&apos;s why we&apos;ve implemented the highest security standards
          to protect your scheduled payments.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {securityFeatures.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6 text-center leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <motion.li
                      key={detailIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: detailIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Security Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Security by the Numbers
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our commitment to security is reflected in these impressive
            statistics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {securityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Security Assurance Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shield className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Security Guarantee</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              We guarantee the security of your scheduled payments. If any
              unauthorized transaction occurs due to our system, we&apos;ll
              reimburse you 100% of the amount.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <CheckCircle className="w-4 h-4" />
                <span>100% fraud protection</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <CheckCircle className="w-4 h-4" />
                <span>Zero liability guarantee</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <CheckCircle className="w-4 h-4" />
                <span>24/7 security monitoring</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Security Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Security Best Practices
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Follow these tips to keep your account secure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-0 shadow-xl rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  What to Do
                </h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Enable two-factor authentication</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Use strong, unique passwords</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Keep your device software updated</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Monitor your scheduled payments regularly</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-0 shadow-xl rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  What to Avoid
                </h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0">
                    ×
                  </div>
                  <span>Sharing your login credentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0">
                    ×
                  </div>
                  <span>Using public Wi-Fi for transactions</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0">
                    ×
                  </div>
                  <span>Clicking suspicious links</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0">
                    ×
                  </div>
                  <span>Ignoring security notifications</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentSecurity;

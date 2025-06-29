import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  CreditCard,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-6 h-6" />,
    text: "Instant Processing",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    text: "Bank-Level Security",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    text: "Global Coverage",
  },
  {
    icon: <CreditCard className="w-6 h-6" />,
    text: "Multiple Payment Methods",
  },
];

const PayBillCTA = () => {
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
          Ready to Simplify Your Bill Payments?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Join millions of users who trust Horizon for their bill payments. Get
          started today and experience the future of financial management.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <Card className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 border-0 shadow-2xl rounded-3xl overflow-hidden">
          <CardContent className="p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  Start Paying Bills Today
                </h3>
                <p className="text-lg mb-8 opacity-90 leading-relaxed">
                  Experience lightning-fast bill payments with competitive fees
                  and unmatched security. Join thousands of satisfied customers
                  worldwide.
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        {benefit.icon}
                      </div>
                      <span className="font-semibold">{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center gap-6 text-sm opacity-80">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-300 fill-current"
                        />
                      ))}
                    </div>
                    <span>4.9/5 Rating</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>2.8M+ Users</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Side - CTA Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
              >
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold text-white mb-2">
                    Get Started in Minutes
                  </h4>
                  <p className="text-white/80">
                    No setup fees • No monthly charges • Cancel anytime
                  </p>
                </div>

                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-emerald-600 font-bold py-4 px-6 rounded-xl hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
                  >
                    Create Free Account
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full border-2 border-white text-white font-bold py-4 px-6 rounded-xl hover:bg-white hover:text-emerald-600 transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
                  >
                    Download Mobile App
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-white/70 text-sm">
                    By creating an account, you agree to our{" "}
                    <a
                      href="#"
                      className="underline hover:text-white transition-colors"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      className="underline hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Features Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Secure & Reliable
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Bank-level security with 99.9% uptime guarantee
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Lightning Fast
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Most payments processed in under 30 seconds
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Global Coverage
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Available in 100+ countries with local support
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default PayBillCTA;

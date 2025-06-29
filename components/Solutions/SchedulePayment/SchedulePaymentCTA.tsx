import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  ArrowRight,
  CheckCircle,
  Clock,
  Shield,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    text: "Save time with automation",
  },
  {
    icon: <Shield className="w-6 h-6 text-white" />,
    text: "Never miss a payment",
  },
  {
    icon: <Zap className="w-6 h-6 text-white" />,
    text: "Instant processing",
  },
];

const SchedulePaymentCTA = () => {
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
          Ready to Simplify Your Payments?
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Join thousands of users who have transformed their financial
          management with scheduled payments. Start automating your transfers
          today.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold">Get Started Today</h3>
                </div>

                <p className="text-lg mb-8 opacity-90 leading-relaxed">
                  Set up your first scheduled payment in minutes. Our intuitive
                  interface guides you through the entire process, making it
                  easy to automate your financial obligations.
                </p>

                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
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

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Schedule Your First Payment
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>

              {/* Right Side - Visual Elements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="space-y-6">
                    {/* Sample Scheduled Payment Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="bg-white/20 rounded-xl p-6 backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-400 flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-white">
                              Monthly Rent
                            </div>
                            <div className="text-sm text-white/80">
                              Recurring Payment
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-white">$1,200</div>
                          <div className="text-sm text-white/80">USD</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-white/90">
                        <span>Next Payment: Dec 1, 2024</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-emerald-300" />
                          <span>Active</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Progress Indicator */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      viewport={{ once: true }}
                      className="bg-white/20 rounded-xl p-6 backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-white">
                          Setup Progress
                        </span>
                        <span className="text-sm text-white/80">3/3 Steps</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1, delay: 0.6 }}
                          viewport={{ once: true }}
                          className="bg-emerald-300 h-2 rounded-full"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-white/80 mt-2">
                        <span>Recipient</span>
                        <span>Amount</span>
                        <span>Schedule</span>
                      </div>
                    </motion.div>

                    {/* Success Message */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      viewport={{ once: true }}
                      className="bg-emerald-400/20 rounded-xl p-4 backdrop-blur-sm border border-emerald-300/30"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-emerald-300" />
                        <div>
                          <div className="font-semibold text-white">
                            Payment Scheduled!
                          </div>
                          <div className="text-sm text-white/80">
                            You&apos;ll receive a confirmation email shortly
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Benefits */}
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
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Quick Setup
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Set up your first scheduled payment in under 3 minutes
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Secure & Reliable
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Bank-level security with 99.9% success rate
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Instant Processing
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Payments processed instantly at scheduled times
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentCTA;

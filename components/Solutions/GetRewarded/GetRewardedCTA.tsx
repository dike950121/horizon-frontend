import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Gift,
  Star,
  Zap,
  Shield,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: <Gift className="w-6 h-6" />,
    text: "Earn points on every transfer",
  },
  {
    icon: <Star className="w-6 h-6" />,
    text: "Redeem for cashback & rewards",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    text: "Instant redemption process",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    text: "Secure & reliable platform",
  },
];

const trustIndicators = [
  "45,000+ Active Members",
  "2.8M+ Points Earned",
  "180K+ Rewards Redeemed",
  "4.9/5 Member Rating",
];

const GetRewardedCTA = () => {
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
          Start Earning Rewards Today
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Join thousands of members who are already earning points and redeeming
          rewards. It&apos;s free to join and you can start earning immediately!
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <Card className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 border-0 shadow-3xl rounded-3xl overflow-hidden">
          <CardContent className="p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <div className="mb-8">
                  <h3 className="text-3xl md:text-4xl font-bold mb-6">
                    Join the Horizon Rewards Program
                  </h3>
                  <p className="text-lg mb-8 opacity-90">
                    Join thousands of satisfied customers who have transformed
                    their financial management with our rewards system.
                    Don&apos;t miss out on earning while you transfer.
                  </p>
                </div>

                {/* Benefits */}
                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        {benefit.icon}
                      </div>
                      <span className="text-lg font-semibold">
                        {benefit.text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Indicators */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {trustIndicators.map((indicator, index) => (
                    <motion.div
                      key={indicator}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 text-sm opacity-80"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-300" />
                      <span>{indicator}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg flex items-center justify-center gap-2"
                  >
                    Join Rewards Program
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-emerald-600 transition-all duration-300 text-lg"
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>

              {/* Right Side - Visual */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Animated Background Elements */}
                {/* <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute bottom-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-pulse" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                </div> */}

                {/* Main Visual Content */}
                <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                      <Gift className="w-12 h-12 text-white" />
                    </div>

                    <h4 className="text-2xl font-bold text-white mb-4">
                      Welcome Bonus
                    </h4>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                        <span className="text-white font-semibold">
                          First Transfer
                        </span>
                        <span className="text-emerald-300 font-bold">
                          1,000 pts
                        </span>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                        <span className="text-white font-semibold">
                          Referral Bonus
                        </span>
                        <span className="text-emerald-300 font-bold">
                          500 pts
                        </span>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                        <span className="text-white font-semibold">
                          Birthday Gift
                        </span>
                        <span className="text-emerald-300 font-bold">
                          1,000 pts
                        </span>
                      </div>
                    </div>

                    <div className="bg-white/20 rounded-2xl p-4">
                      <div className="text-sm text-white/80 mb-2">
                        Total Potential Bonus
                      </div>
                      <div className="text-3xl font-bold text-white">
                        2,500 pts
                      </div>
                      <div className="text-sm text-emerald-300">
                        = $25 in rewards
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Star className="w-8 h-8 text-white" />
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center shadow-lg"
                >
                  <TrendingUp className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Trust Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <div className="text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="font-semibold">Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="font-semibold">45K+ Members</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="font-semibold">Instant Redemption</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="font-semibold">4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default GetRewardedCTA;

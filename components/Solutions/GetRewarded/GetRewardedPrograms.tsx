import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Star,
  Crown,
  Diamond,
  Zap,
  Gift,
  Shield,
  Globe,
  TrendingUp,
} from "lucide-react";

const programs = [
  {
    tier: "Bronze",
    icon: <Star className="w-8 h-8 text-amber-500" />,
    color: "from-amber-500 to-amber-600",
    bgColor:
      "from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/40",
    textColor: "text-amber-700 dark:text-amber-300",
    points: "1 point per $1",
    benefits: [
      "Basic rewards program",
      "Standard transfer fees",
      "Email support",
      "Mobile app access",
      "Points never expire",
    ],
    requirements: "No minimum requirements",
  },
  {
    tier: "Silver",
    icon: <Crown className="w-8 h-8 text-gray-500" />,
    color: "from-gray-500 to-gray-600",
    bgColor:
      "from-gray-100 to-gray-200 dark:from-gray-900/40 dark:to-gray-800/40",
    textColor: "text-gray-700 dark:text-gray-300",
    points: "1.5 points per $1",
    benefits: [
      "Enhanced rewards program",
      "5% lower transfer fees",
      "Priority support",
      "Exclusive partner offers",
      "Birthday bonus points",
      "Referral rewards",
    ],
    requirements: "$1,000+ monthly transfers",
  },
  {
    tier: "Gold",
    icon: <Diamond className="w-8 h-8 text-yellow-500" />,
    color: "from-yellow-500 to-yellow-600",
    bgColor:
      "from-yellow-100 to-yellow-200 dark:from-yellow-900/40 dark:to-yellow-800/40",
    textColor: "text-yellow-700 dark:text-yellow-300",
    points: "2 points per $1",
    benefits: [
      "Premium rewards program",
      "10% lower transfer fees",
      "24/7 dedicated support",
      "Exclusive VIP events",
      "Double points on weekends",
      "Free express transfers",
      "Personal account manager",
    ],
    requirements: "$5,000+ monthly transfers",
  },
  {
    tier: "Platinum",
    icon: <Diamond className="w-8 h-8 text-purple-500" />,
    color: "from-purple-500 to-purple-600",
    bgColor:
      "from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40",
    textColor: "text-purple-700 dark:text-purple-300",
    points: "3 points per $1",
    benefits: [
      "Ultimate rewards program",
      "15% lower transfer fees",
      "Concierge service",
      "Exclusive travel benefits",
      "Triple points on holidays",
      "Free premium features",
      "Custom rewards program",
      "Invitation-only events",
    ],
    requirements: "$10,000+ monthly transfers",
  },
];

const GetRewardedPrograms = () => {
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
          Choose Your Rewards Tier
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Unlock better rewards, lower fees, and exclusive benefits as you
          advance through our membership tiers.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {programs.map((program, index) => (
          <motion.div
            key={program.tier}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card
              className={`bg-gradient-to-br ${program.bgColor} border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300`}
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${program.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  {program.icon}
                </div>
                <CardTitle
                  className={`text-2xl font-bold ${program.textColor} mb-2`}
                >
                  {program.tier}
                </CardTitle>
                <div className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                  {program.points}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Benefits:
                  </h4>
                  <ul className="space-y-2">
                    {program.benefits.map((benefit, benefitIndex) => (
                      <motion.li
                        key={benefitIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: benefitIndex * 0.1,
                        }}
                        viewport={{ once: true }}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${program.color} mt-2 flex-shrink-0`}
                        />
                        <span>{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    <strong>Requirements:</strong> {program.requirements}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tier Comparison Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Advance Your Tier</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Transfer more money to unlock higher tiers and earn better
              rewards. Your tier is calculated based on your monthly transfer
              volume.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-300" />
                <span>Bronze: $0+</span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-gray-300" />
                <span>Silver: $1,000+</span>
              </div>
              <div className="flex items-center gap-2">
                <Diamond className="w-4 h-4 text-yellow-300" />
                <span>Gold: $5,000+</span>
              </div>
              <div className="flex items-center gap-2">
                <Diamond className="w-4 h-4 text-purple-300" />
                <span>Platinum: $10,000+</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default GetRewardedPrograms;

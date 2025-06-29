import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  Calendar,
  Zap,
  Gift,
  Star,
  TrendingUp,
  Clock,
} from "lucide-react";

const earnMethods = [
  {
    icon: <DollarSign className="w-8 h-8 text-white" />,
    title: "Money Transfers",
    description: "Earn points on every dollar you transfer",
    points: "1-3 points per $1",
    color: "from-emerald-500 to-emerald-600",
    bgColor:
      "from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40",
  },
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Refer Friends",
    description: "Get bonus points when friends join",
    points: "500 points per referral",
    color: "from-blue-500 to-blue-600",
    bgColor:
      "from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40",
  },
  {
    icon: <Calendar className="w-8 h-8 text-white" />,
    title: "Birthday Bonus",
    description: "Special points on your birthday",
    points: "1,000 bonus points",
    color: "from-pink-500 to-pink-600",
    bgColor:
      "from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40",
  },
  {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "Weekend Bonus",
    description: "Extra points on weekends (Gold+)",
    points: "2x points on weekends",
    color: "from-yellow-500 to-yellow-600",
    bgColor:
      "from-yellow-100 to-yellow-200 dark:from-yellow-900/40 dark:to-yellow-800/40",
  },
  {
    icon: <Gift className="w-8 h-8 text-white" />,
    title: "Holiday Promotions",
    description: "Special holiday bonus points",
    points: "3x points on holidays",
    color: "from-purple-500 to-purple-600",
    bgColor:
      "from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40",
  },
  {
    icon: <Star className="w-8 h-8 text-white" />,
    title: "First Transfer",
    description: "Welcome bonus for new users",
    points: "1,000 welcome points",
    color: "from-orange-500 to-orange-600",
    bgColor:
      "from-orange-100 to-orange-200 dark:from-orange-900/40 dark:to-orange-800/40",
  },
];

const bonusEvents = [
  {
    title: "Double Points Day",
    date: "Every Friday",
    description: "Earn 2x points on all transfers",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Referral Week",
    date: "Monthly",
    description: "Extra bonus for successful referrals",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Holiday Bonuses",
    date: "Seasonal",
    description: "Special rewards during holidays",
    icon: <Gift className="w-6 h-6" />,
  },
];

const GetRewardedEarn = () => {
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
          How to Earn Points
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Discover all the ways to earn rewards points and maximize your
          benefits with our comprehensive earning program.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {earnMethods.map((method, index) => (
          <motion.div
            key={method.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card
              className={`bg-gradient-to-br ${method.bgColor} border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300`}
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${method.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  {method.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {method.title}
                </CardTitle>
                <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                  {method.points}
                </div>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <p className="text-gray-700 dark:text-gray-300">
                  {method.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Bonus Events Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Special Bonus Events
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Take advantage of these limited-time opportunities to earn extra
            points
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bonusEvents.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-xl rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
                    {event.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h4>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold mb-3">
                    {event.date}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Points Calculator Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Points Calculator</h3>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Calculate how many points you&apos;ll earn on your next transfer
              based on the amount and destination.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <input
                  type="number"
                  placeholder="Enter amount"
                  className="flex-1 px-4 py-3 rounded-xl text-gray-900 font-semibold"
                />
                <button className="px-6 py-3 bg-white text-emerald-600 font-bold rounded-xl hover:bg-gray-100 transition-colors">
                  Calculate
                </button>
              </div>
              <div className="text-center">
                <p className="text-sm opacity-80">
                  Example: $1,000 transfer = 1,000-3,000 points
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default GetRewardedEarn;

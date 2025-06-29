import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Trophy,
  Medal,
  Award,
  Star,
  TrendingUp,
  Users,
  Crown,
  Zap,
} from "lucide-react";

const leaderboardData = [
  {
    rank: 1,
    name: "Sarah Johnson",
    avatar: "👩‍💼",
    points: "125,430",
    tier: "Platinum",
    tierColor: "text-purple-600 dark:text-purple-400",
    tierBg: "bg-purple-100 dark:bg-purple-900/30",
    medal: <Trophy className="w-6 h-6 text-yellow-500" />,
    change: "+2,450",
    trend: "up",
  },
  {
    rank: 2,
    name: "Michael Chen",
    avatar: "👨‍💻",
    points: "98,720",
    tier: "Gold",
    tierColor: "text-yellow-600 dark:text-yellow-400",
    tierBg: "bg-yellow-100 dark:bg-yellow-900/30",
    medal: <Medal className="w-6 h-6 text-gray-400" />,
    change: "+1,890",
    trend: "up",
  },
  {
    rank: 3,
    name: "Emma Rodriguez",
    avatar: "👩‍🏫",
    points: "87,340",
    tier: "Gold",
    tierColor: "text-yellow-600 dark:text-yellow-400",
    tierBg: "bg-yellow-100 dark:bg-yellow-900/30",
    medal: <Award className="w-6 h-6 text-amber-600" />,
    change: "+1,230",
    trend: "up",
  },
  {
    rank: 4,
    name: "David Thompson",
    avatar: "👨‍🦳",
    points: "76,890",
    tier: "Silver",
    tierColor: "text-gray-600 dark:text-gray-400",
    tierBg: "bg-gray-100 dark:bg-gray-900/30",
    medal: <Star className="w-6 h-6 text-white" />,
    change: "+890",
    trend: "up",
  },
  {
    rank: 5,
    name: "Lisa Wang",
    avatar: "👩‍🎨",
    points: "65,420",
    tier: "Silver",
    tierColor: "text-gray-600 dark:text-gray-400",
    tierBg: "bg-gray-100 dark:bg-gray-900/30",
    medal: <Star className="w-6 h-6 text-white" />,
    change: "+670",
    trend: "up",
  },
  {
    rank: 6,
    name: "James Wilson",
    avatar: "👨‍⚕️",
    points: "54,780",
    tier: "Bronze",
    tierColor: "text-amber-600 dark:text-amber-400",
    tierBg: "bg-amber-100 dark:bg-amber-900/30",
    medal: <Star className="w-6 h-6 text-white" />,
    change: "+450",
    trend: "up",
  },
  {
    rank: 7,
    name: "Maria Garcia",
    avatar: "👩‍🍳",
    points: "43,210",
    tier: "Bronze",
    tierColor: "text-amber-600 dark:text-amber-400",
    tierBg: "bg-amber-100 dark:bg-amber-900/30",
    medal: <Star className="w-6 h-6 text-white" />,
    change: "+320",
    trend: "up",
  },
  {
    rank: 8,
    name: "Robert Kim",
    avatar: "👨‍🔬",
    points: "38,950",
    tier: "Bronze",
    tierColor: "text-amber-600 dark:text-amber-400",
    tierBg: "bg-amber-100 dark:bg-amber-900/30",
    medal: <Star className="w-6 h-6 text-white" />,
    change: "+280",
    trend: "up",
  },
];

const monthlyStats = [
  {
    title: "Total Points Earned",
    value: "2.8M+",
    change: "+15%",
    trend: "up",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Active Members",
    value: "45K+",
    change: "+8%",
    trend: "up",
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Rewards Redeemed",
    value: "$180K+",
    change: "+22%",
    trend: "up",
    icon: <Crown className="w-6 h-6" />,
  },
  {
    title: "Average Points",
    value: "12,450",
    change: "+5%",
    trend: "up",
    icon: <Zap className="w-6 h-6" />,
  },
];

const GetRewardedLeaderboard = () => {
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
          Rewards Leaderboard
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          See who&apos;s earning the most points this month. Compete with other
          users and climb the leaderboard to unlock exclusive rewards.
        </p>
      </motion.div>

      {/* Monthly Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {monthlyStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-xl rounded-2xl overflow-hidden">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  {stat.title}
                </div>
                <div className="flex items-center justify-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  <TrendingUp
                    className={`w-4 h-4 ${stat.trend === "down" ? "rotate-180" : ""}`}
                  />
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
            <CardTitle className="text-2xl font-bold flex items-center gap-3">
              <Trophy className="w-6 h-6" />
              Top Points Earners - This Month
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {leaderboardData.map((user, index) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                >
                  {/* Rank */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center font-bold text-emerald-600 dark:text-emerald-400">
                      {user.rank}
                    </div>
                    {user.medal}
                  </div>

                  {/* Avatar & Name */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-3xl">{user.avatar}</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {user.name}
                      </div>
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${user.tierBg} ${user.tierColor}`}
                      >
                        {user.tier}
                      </div>
                    </div>
                  </div>

                  {/* Points */}
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {user.points} pts
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      <TrendingUp
                        className={`w-3 h-3 ${user.trend === "down" ? "rotate-180" : ""}`}
                      />
                      {user.change}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Competition Banner */}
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
              <Crown className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Join the Competition</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Start earning points today and climb the leaderboard. Top
              performers get exclusive rewards and recognition.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-300" />
                <span>1st Place: $1,000 Bonus</span>
              </div>
              <div className="flex items-center gap-2">
                <Medal className="w-4 h-4 text-gray-300" />
                <span>2nd Place: $500 Bonus</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>3rd Place: $250 Bonus</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        See how you rank against other users. Don&apos;t miss out on exclusive
        rewards and recognition.
      </p>
    </section>
  );
};

export default GetRewardedLeaderboard;

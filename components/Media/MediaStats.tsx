import { motion } from "framer-motion";
import { TrendingUp, Users, Globe, Award, Eye, Share2 } from "lucide-react";

const MediaStats = () => {
  const stats = [
    {
      title: "Global Reach",
      value: "150+",
      subtitle: "Countries",
      change: "+12",
      trend: "up",
      icon: <Globe className="w-6 h-6" />,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      title: "Media Mentions",
      value: "2.5K+",
      subtitle: "This Year",
      change: "+18%",
      trend: "up",
      icon: <Share2 className="w-6 h-6" />,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "Press Coverage",
      value: "850+",
      subtitle: "Articles",
      change: "+25%",
      trend: "up",
      icon: <Eye className="w-6 h-6" />,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      title: "Awards Won",
      value: "45",
      subtitle: "Recognition",
      change: "+3",
      trend: "up",
      icon: <Award className="w-6 h-6" />,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
      gradient: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mb-20"
    >
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Media Impact & Reach
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Our commitment to transparency and innovation has earned us
          recognition worldwide
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
            />

            <div className="relative z-10">
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 ${stat.bgColor} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <div className={stat.color}>{stat.icon}</div>
              </div>

              {/* Stats */}
              <div className="space-y-2">
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.subtitle}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {stat.title}
                </h3>

                {/* Trend */}
                <div className="flex items-center space-x-1">
                  <TrendingUp
                    className={`w-4 h-4 ${
                      stat.trend === "up"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400 rotate-180"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      stat.trend === "up"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default MediaStats;

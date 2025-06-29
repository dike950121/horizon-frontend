import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Newspaper,
  TrendingUp,
  Users,
} from "lucide-react";

const MediaNews = () => {
  const newsItems = [
    {
      id: 1,
      type: "Press Release",
      title: "Horizon Money Transfer Expands to 50 New Countries",
      excerpt:
        "Leading fintech company announces major global expansion, bringing secure money transfer services to millions of new users worldwide.",
      date: "2024-01-15",
      readTime: "3 min read",
      category: "expansion",
      featured: true,
      tags: ["expansion", "global", "fintech"],
    },
    {
      id: 2,
      type: "News Article",
      title: "CEO Sarah Johnson Named to Forbes 30 Under 30",
      excerpt:
        "Horizon's innovative leader recognized for revolutionizing the money transfer industry with cutting-edge technology and inclusive financial services.",
      date: "2024-01-10",
      readTime: "5 min read",
      category: "leadership",
      featured: false,
      tags: ["leadership", "awards", "innovation"],
    },
    {
      id: 3,
      type: "Press Release",
      title: "Partnership with Global Banking Consortium Announced",
      excerpt:
        "Strategic collaboration to enhance cross-border payment infrastructure and reduce transaction costs for customers worldwide.",
      date: "2024-01-08",
      readTime: "4 min read",
      category: "partnership",
      featured: false,
      tags: ["partnership", "banking", "infrastructure"],
    },
    {
      id: 4,
      type: "News Article",
      title: "Horizon Launches AI-Powered Fraud Detection System",
      excerpt:
        "Advanced machine learning technology provides real-time protection for users, setting new industry standards for security.",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "technology",
      featured: false,
      tags: ["AI", "security", "technology"],
    },
    {
      id: 5,
      type: "Press Release",
      title: "Record-Breaking Q4 Results: 200% Growth in User Base",
      excerpt:
        "Company reports exceptional performance with significant increases in transaction volume and customer satisfaction scores.",
      date: "2024-01-02",
      readTime: "4 min read",
      category: "financial",
      featured: false,
      tags: ["growth", "financial", "performance"],
    },
    {
      id: 6,
      type: "News Article",
      title: "Community Impact: $1M Donated to Educational Programs",
      excerpt:
        "Horizon's commitment to social responsibility demonstrated through major investment in global education initiatives.",
      date: "2023-12-28",
      readTime: "3 min read",
      category: "community",
      featured: false,
      tags: ["community", "education", "charity"],
    },
  ];

  const featuredNews = newsItems.find((item) => item.featured);
  const regularNews = newsItems.filter((item) => !item.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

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
          Latest News & Press Releases
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Stay updated with the latest developments, announcements, and media
          coverage from Horizon Money Transfer.
        </motion.p>
      </div>

      {/* Featured News */}
      {featuredNews && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-3xl p-8 border border-emerald-200/50 dark:border-emerald-700/50">
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-medium rounded-full">
                Featured
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Newspaper className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                    {featuredNews.type}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                  {featuredNews.title}
                </h3>

                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {featuredNews.excerpt}
                </p>

                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(featuredNews.date)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{featuredNews.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-all duration-300">
                    <span>Read Full Article</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50">
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-emerald-200 to-emerald-300 dark:from-emerald-800 dark:to-emerald-700 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-16 h-16 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Regular News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regularNews.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            {/* Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
              <Newspaper className="w-12 h-12 text-gray-400 dark:text-gray-500" />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                  {item.type}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDate(item.date)}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 leading-tight group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                {item.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{item.readTime}</span>
                </div>

                <button className="inline-flex items-center space-x-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors duration-300">
                  <span>Read More</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Newsletter Signup */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-3xl p-8 border border-emerald-200/50 dark:border-emerald-700/50">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Stay Updated with Our Newsletter
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Get the latest news, press releases, and media updates delivered
            directly to your inbox.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 w-full px-4 py-3 bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default MediaNews;

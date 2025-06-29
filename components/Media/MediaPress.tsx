import { motion } from "framer-motion";
import {
  Download,
  FileText,
  Image as ImageIcon,
  Video,
  Users,
  Mail,
  Phone,
  Globe,
  Award,
  TrendingUp,
} from "lucide-react";

const MediaPress = () => {
  const pressResources = [
    {
      title: "Company Fact Sheet",
      description: "Key facts, figures, and company overview",
      icon: <FileText className="w-6 h-6" />,
      format: "PDF",
      size: "2.1 MB",
      downloads: "1,247",
    },
    {
      title: "Executive Biographies",
      description: "Professional backgrounds of leadership team",
      icon: <Users className="w-6 h-6" />,
      format: "PDF",
      size: "1.8 MB",
      downloads: "892",
    },
    {
      title: "Brand Guidelines",
      description: "Logo usage, colors, and brand standards",
      icon: <ImageIcon className="w-6 h-6" />,
      format: "ZIP",
      size: "15.2 MB",
      downloads: "2,156",
    },
    {
      title: "Product Screenshots",
      description: "High-resolution app and platform images",
      icon: <ImageIcon className="w-6 h-6" />,
      format: "ZIP",
      size: "8.7 MB",
      downloads: "1,634",
    },
    {
      title: "Corporate Video Assets",
      description: "B-roll footage and promotional videos",
      icon: <Video className="w-6 h-6" />,
      format: "ZIP",
      size: "45.3 MB",
      downloads: "756",
    },
    {
      title: "Press Release Archive",
      description: "Complete collection of press releases",
      icon: <FileText className="w-6 h-6" />,
      format: "PDF",
      size: "3.4 MB",
      downloads: "1,089",
    },
  ];

  const companyStats = [
    {
      label: "Founded",
      value: "2018",
      icon: <Award className="w-5 h-5" />,
    },
    {
      label: "Countries Served",
      value: "150+",
      icon: <Globe className="w-5 h-5" />,
    },
    {
      label: "Employees",
      value: "2,500+",
      icon: <Users className="w-5 h-5" />,
    },
    {
      label: "Annual Transactions",
      value: "$15B+",
      icon: <TrendingUp className="w-5 h-5" />,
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
          Press Kit & Media Resources
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Everything journalists and media professionals need to cover Horizon
          Money Transfer accurately and effectively.
        </motion.p>
      </div>

      {/* Company Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
      >
        {companyStats.map((stat, index) => (
          <div
            key={stat.label}
            className="text-center p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl mb-4">
              <div className="text-emerald-600 dark:text-emerald-400">
                {stat.icon}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Press Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {pressResources.map((resource, index) => (
          <motion.div
            key={resource.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <div className="text-emerald-600 dark:text-emerald-400">
                    {resource.icon}
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300 rounded-lg">
                    {resource.format}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {resource.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {resource.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>{resource.size}</span>
                  <span>•</span>
                  <span>{resource.downloads} downloads</span>
                </div>

                <button className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition-all duration-300 group-hover:scale-105">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Media Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-3xl p-8 border border-emerald-200/50 dark:border-emerald-700/50"
      >
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Media Contact Information
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            For press inquiries, interviews, and media requests
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Email
                </h4>
                <p className="text-emerald-600 dark:text-emerald-400">
                  press@horizon.com
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  For general press inquiries
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Phone
                </h4>
                <p className="text-emerald-600 dark:text-emerald-400">
                  +1 (555) 123-4567
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Available 24/7 for urgent requests
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Website
                </h4>
                <p className="text-emerald-600 dark:text-emerald-400">
                  horizon.com/media
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Complete media resource center
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Response Time
                </h4>
                <p className="text-emerald-600 dark:text-emerald-400">
                  Within 2 hours
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  For all media inquiries
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="inline-flex items-center space-x-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-all duration-300">
            <Mail className="w-5 h-5" />
            <span>Contact Media Team</span>
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default MediaPress;

import { motion } from "framer-motion";
import { Camera, Video, Mic, Newspaper, Users, Globe } from "lucide-react";

const MediaHero = () => {
  const mediaFeatures = [
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Press Photos",
      description: "High-resolution images for media use",
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "Video Content",
      description: "Corporate videos and interviews",
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Podcasts",
      description: "Audio content and interviews",
    },
    {
      icon: <Newspaper className="w-6 h-6" />,
      title: "Press Releases",
      description: "Latest news and announcements",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center mb-20"
    >
      {/* Hero Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 rounded-3xl mb-8 shadow-2xl"
      >
        <Globe className="w-12 h-12 text-white" />
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-6 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-5xl md:text-6xl lg:text-7xl"
      >
        Media Center
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-12 text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-4xl mx-auto"
      >
        Access the latest news, press materials, and media resources from
        Horizon Money Transfer. Stay connected with our global mission to
        empower communities through secure financial services.
      </motion.p>

      {/* Media Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
      >
        {mediaFeatures.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            className="group p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="p-3 bg-gradient-to-r from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <div className="text-emerald-600 dark:text-emerald-400">
                  {feature.icon}
                </div>
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
          <Users className="w-5 h-5" />
          <span className="font-medium">Media Inquiries?</span>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 dark:hover:shadow-emerald-500/10"
        >
          Contact Our Team
        </a>
      </motion.div>
    </motion.section>
  );
};

export default MediaHero;

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Camera,
  Download,
  ExternalLink,
  Filter,
  Image as ImageIcon,
} from "lucide-react";

const MediaGallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filters = [
    { id: "all", label: "All Photos", count: 24 },
    { id: "events", label: "Events", count: 8 },
    { id: "team", label: "Team", count: 6 },
    { id: "offices", label: "Offices", count: 5 },
    { id: "products", label: "Products", count: 5 },
  ];

  const galleryItems = [
    {
      id: 1,
      category: "events",
      title: "Global Money Transfer Conference 2024",
      description: "CEO Sarah Johnson speaking at the annual conference",
      image: "/images/media/event-1.jpg",
      tags: ["conference", "leadership", "global"],
    },
    {
      id: 2,
      category: "team",
      title: "Executive Leadership Team",
      description: "Our diverse leadership team driving innovation",
      image: "/images/media/team-1.jpg",
      tags: ["leadership", "diversity", "innovation"],
    },
    {
      id: 3,
      category: "offices",
      title: "New York Headquarters",
      description: "Modern office space in Manhattan",
      image: "/images/media/office-1.jpg",
      tags: ["headquarters", "modern", "new-york"],
    },
    {
      id: 4,
      category: "products",
      title: "Mobile App Interface",
      description: "User-friendly mobile application design",
      image: "/images/media/product-1.jpg",
      tags: ["mobile", "app", "interface"],
    },
    {
      id: 5,
      category: "events",
      title: "Community Outreach Program",
      description: "Supporting local communities worldwide",
      image: "/images/media/event-2.jpg",
      tags: ["community", "outreach", "global"],
    },
    {
      id: 6,
      category: "team",
      title: "Technology Team",
      description: "Our innovative tech team at work",
      image: "/images/media/team-2.jpg",
      tags: ["technology", "innovation", "team"],
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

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
          Press Photo Gallery
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          High-resolution images available for media use. All photos are free to
          download and use with proper attribution.
        </motion.p>
      </div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
              activeFilter === filter.id
                ? "bg-emerald-600 text-white shadow-lg"
                : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 border border-gray-200/50 dark:border-gray-700/50"
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>{filter.label}</span>
            <span className="text-xs opacity-75">({filter.count})</span>
          </button>
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
          >
            {/* Image Placeholder */}
            <div className="relative h-64 bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/30 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="w-16 h-16 text-emerald-600 dark:text-emerald-400 opacity-50" />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-3">
                  <button className="p-3 bg-white/90 dark:bg-gray-800/90 rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200">
                    <Download className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  </button>
                  <button className="p-3 bg-white/90 dark:bg-gray-800/90 rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-colors duration-200">
                    <ExternalLink className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-3">
                <Camera className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                  {item.category}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {item.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Download All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center mt-12"
      >
        <button className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 dark:hover:shadow-emerald-500/10">
          <Download className="w-5 h-5" />
          <span>Download All Photos (ZIP)</span>
        </button>
      </motion.div>
    </motion.section>
  );
};

export default MediaGallery;

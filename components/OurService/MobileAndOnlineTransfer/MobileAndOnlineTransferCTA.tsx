"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  Globe,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileAndOnlineTransferCTA = () => {
  const stats = [
    {
      value: "200+",
      label: "Countries",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      value: "10M+",
      label: "Users",
      icon: <Users className="w-6 h-6" />,
    },
    {
      value: "99.9%",
      label: "Success Rate",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      value: "24/7",
      label: "Support",
      icon: <CheckCircle className="w-6 h-6" />,
    },
  ];

  const testimonials = [
    {
      text: "The fastest and most reliable money transfer service I've ever used!",
      author: "Sarah Johnson",
      rating: 5,
    },
    {
      text: "Incredibly easy to use and the rates are unbeatable.",
      author: "Michael Chen",
      rating: 5,
    },
    {
      text: "Perfect for sending money to my family overseas.",
      author: "Maria Rodriguez",
      rating: 5,
    },
  ];

  return (
    <div className="space-y-16">
      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-emerald-500 to-blue-600 rounded-3xl p-8 md:p-12 text-white"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Millions Worldwide
          </h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Join our global community of satisfied customers who trust us for
            their international money transfer needs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="text-white">{stat.icon}</div>
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-emerald-100 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Testimonials */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
          What Our Customers Say
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {testimonial.author}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-3xl p-8 md:p-12"
      >
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl mb-8 shadow-2xl"
          >
            <Smartphone className="w-10 h-10 text-white" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Start
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">
              {" "}
              Sending Money?
            </span>
          </h2>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Join millions of users who trust Horizon for their international
            money transfers. Get started today and experience the future of
            global payments.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Start Your First Transfer
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300"
            >
              Download Mobile App
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-6 text-sm text-gray-500 dark:text-gray-400"
          >
            No setup fees • Instant transfers • 24/7 support
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default MobileAndOnlineTransferCTA;

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Small Business Owner",
    location: "New York, USA",
    rating: 5,
    content:
      "Horizon's bill payment service has been a game-changer for my business. I can pay all my utility bills in one place, and the instant processing saves me hours every month. The mobile app is incredibly user-friendly!",
    avatar: "👩‍💼",
    category: "Business",
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    location: "San Francisco, USA",
    rating: 5,
    content:
      "I've been using Horizon for over 2 years now, and I'm impressed with their security and reliability. Never had any issues with payments, and the customer support is excellent when I need help.",
    avatar: "👨‍💻",
    category: "Technology",
  },
  {
    name: "Emma Rodriguez",
    role: "Teacher",
    location: "Toronto, Canada",
    rating: 5,
    content:
      "As someone who travels frequently, I love that I can pay my bills from anywhere in the world. The exchange rates are competitive, and the service is available 24/7. Highly recommended!",
    avatar: "👩‍🏫",
    category: "Education",
  },
  {
    name: "David Thompson",
    role: "Retiree",
    location: "London, UK",
    rating: 5,
    content:
      "The auto-pay feature is fantastic! I set up recurring payments for my regular bills and never worry about missing due dates. The platform is secure and easy to use, even for someone like me who's not tech-savvy.",
    avatar: "👨‍🦳",
    category: "Retirement",
  },
  {
    name: "Lisa Wang",
    role: "Freelance Designer",
    location: "Melbourne, Australia",
    rating: 5,
    content:
      "I work with clients globally and need to manage bills in different currencies. Horizon makes this seamless with their global coverage and competitive fees. The real-time tracking is a great feature.",
    avatar: "👩‍🎨",
    category: "Creative",
  },
  {
    name: "James Wilson",
    role: "Healthcare Professional",
    location: "Chicago, USA",
    rating: 5,
    content:
      "With my busy schedule, I need reliable services that work when I need them. Horizon's bill payment platform has never let me down. The mobile app is intuitive and the processing is lightning-fast.",
    avatar: "👨‍⚕️",
    category: "Healthcare",
  },
];

const PayBillTestimonials = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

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
          What Our Customers Say
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Don&apos;t just take our word for it. Here&apos;s what our customers
          say about their bill payment experience.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300 h-full">
              <CardContent className="p-6 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="w-8 h-8 text-emerald-500 opacity-50" />
                  <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full">
                    {testimonial.category}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <div className="flex-grow mb-6">
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                    &quot;{testimonial.content}&quot;
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 mt-auto">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-emerald-600 dark:text-emerald-400">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Overall Rating Banner */}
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
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-yellow-300 fill-current"
                  />
                ))}
              </div>
              <span className="text-2xl font-bold">4.9/5</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">
              Excellent Customer Satisfaction
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Based on over 50,000 customer reviews across multiple platforms
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-300 rounded-full"></span>
                <span>98% Recommend</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-300 rounded-full"></span>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-300 rounded-full"></span>
                <span>Secure & Reliable</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default PayBillTestimonials;

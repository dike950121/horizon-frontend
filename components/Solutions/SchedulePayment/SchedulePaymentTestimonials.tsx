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
      "Scheduled payments have been a game-changer for my business. I no longer worry about missing vendor payments or utility bills. The system is incredibly reliable and saves me hours every month.",
    avatar: "SJ",
    paymentType: "Business Payments",
  },
  {
    name: "Miguel Rodriguez",
    role: "International Student",
    location: "Toronto, Canada",
    rating: 5,
    content:
      "As an international student, I need to send money home regularly. The scheduled payment feature ensures my family always receives support on time, no matter how busy I get with studies.",
    avatar: "MR",
    paymentType: "Family Support",
  },
  {
    name: "Emily Chen",
    role: "Property Manager",
    location: "Los Angeles, USA",
    rating: 5,
    content:
      "Managing multiple rental properties used to be a nightmare with manual payments. Now I schedule all rent payments in advance and never worry about late fees or angry tenants.",
    avatar: "EC",
    paymentType: "Rent Payments",
  },
  {
    name: "David Thompson",
    role: "Freelance Consultant",
    location: "London, UK",
    rating: 5,
    content:
      "The flexibility of scheduled payments is amazing. I can set up recurring payments for my subscriptions and one-time payments for client invoices. It's like having a personal financial assistant.",
    avatar: "DT",
    paymentType: "Subscription Payments",
  },
  {
    name: "Aisha Patel",
    role: "Healthcare Professional",
    location: "Mumbai, India",
    rating: 5,
    content:
      "I use scheduled payments to support my parents back home. The system is so reliable that I never worry about delays. The notifications keep me informed every step of the way.",
    avatar: "AP",
    paymentType: "Family Support",
  },
  {
    name: "James Wilson",
    role: "Retired Teacher",
    location: "Melbourne, Australia",
    rating: 5,
    content:
      "As a retiree, I appreciate the simplicity of scheduled payments. I've set up automatic donations to my favorite charities and never miss a contribution. It's secure and easy to use.",
    avatar: "JW",
    paymentType: "Charitable Donations",
  },
];

const SchedulePaymentTestimonials = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? "text-yellow-400 fill-current"
            : "text-gray-300 dark:text-gray-600"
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
          Discover how scheduled payments are transforming the financial lives
          of people around the world. Real stories from real customers who trust
          us with their automated transfers.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-6">
                  <Quote className="w-8 h-8 text-emerald-500 dark:text-emerald-400" />
                  <div className="flex gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                {/* Testimonial Content */}
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Payment Type Badge */}
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full">
                    {testimonial.paymentType}
                  </span>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Customer Satisfaction Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Customer Satisfaction
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our commitment to excellence is reflected in our customer
            satisfaction metrics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              98%
            </div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Customer Satisfaction
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Based on 50,000+ reviews
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              4.9/5
            </div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Average Rating
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Across all platforms
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              95%
            </div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Would Recommend
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              To friends and family
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              24/7
            </div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Customer Support
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Always here to help
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Quote className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Trusted by Millions</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of satisfied customers who have transformed their
              financial management with our scheduled payment system.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                <span>4.9/5 average rating</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                <span>98% satisfaction rate</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                <span>50,000+ reviews</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentTestimonials;

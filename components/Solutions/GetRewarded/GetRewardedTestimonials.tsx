import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, Gift, DollarSign } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Small Business Owner",
    location: "New York, USA",
    rating: 5,
    content:
      "The Horizon rewards program is incredible! I've earned over $2,000 in cashback just from my regular money transfers. The points system is transparent and the redemption process is seamless.",
    avatar: "👩‍💼",
    category: "Business",
    points: "45,230 pts",
    tier: "Gold",
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    location: "San Francisco, USA",
    rating: 5,
    content:
      "I love how easy it is to earn and redeem points. The tier system motivates me to transfer more, and the exclusive partner offers are fantastic. Best rewards program I've ever used!",
    avatar: "👨‍💻",
    category: "Technology",
    points: "38,450 pts",
    tier: "Silver",
  },
  {
    name: "Emma Rodriguez",
    role: "Teacher",
    location: "Toronto, Canada",
    rating: 5,
    content:
      "As someone who sends money to family abroad regularly, the rewards program is a game-changer. I've redeemed points for gift cards and travel rewards. The weekend bonuses are amazing!",
    avatar: "👩‍🏫",
    category: "Education",
    points: "52,780 pts",
    tier: "Gold",
  },
  {
    name: "David Thompson",
    role: "Retiree",
    location: "London, UK",
    rating: 5,
    content:
      "The rewards program is perfect for someone like me. I can track my points easily, and the cashback option is my favorite. I've saved hundreds of dollars on transfer fees.",
    avatar: "👨‍🦳",
    category: "Retirement",
    points: "28,340 pts",
    tier: "Silver",
  },
  {
    name: "Lisa Wang",
    role: "Freelance Designer",
    location: "Melbourne, Australia",
    rating: 5,
    content:
      "Working with international clients means I transfer money frequently. The Horizon rewards program has made this profitable! I've earned enough points for free flights and hotel stays.",
    avatar: "👩‍🎨",
    category: "Creative",
    points: "67,890 pts",
    tier: "Platinum",
  },
  {
    name: "James Wilson",
    role: "Healthcare Professional",
    location: "Chicago, USA",
    rating: 5,
    content:
      "The mobile app makes managing my rewards so convenient. I can check my points balance, redeem rewards, and track my tier progress on the go. Excellent user experience!",
    avatar: "👨‍⚕️",
    category: "Healthcare",
    points: "31,560 pts",
    tier: "Silver",
  },
];

const GetRewardedTestimonials = () => {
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

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30";
      case "Gold":
        return "text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30";
      case "Silver":
        return "text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/30";
      default:
        return "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30";
    }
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
          What Our Members Say
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Join thousands of satisfied members who are earning and redeeming
          rewards with our comprehensive loyalty program.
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
                  <Quote className="w-8 h-8 text-emerald-600 dark:text-emerald-400 opacity-50" />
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

                {/* Points & Tier */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {testimonial.points}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getTierColor(testimonial.tier)}`}
                  >
                    {testimonial.tier}
                  </span>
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
              Excellent Member Satisfaction
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Based on over 25,000 member reviews across multiple platforms
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4" />
                <span>95% Recommend</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                <span>Average $450 earned</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                <span>Instant Redemption</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default GetRewardedTestimonials;

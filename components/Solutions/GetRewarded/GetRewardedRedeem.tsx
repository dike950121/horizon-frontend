import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  Gift,
  ShoppingBag,
  Plane,
  Coffee,
  Star,
  Zap,
  TrendingUp,
} from "lucide-react";

const redeemOptions = [
  {
    icon: <DollarSign className="w-8 h-8 text-white" />,
    title: "Cashback",
    description: "Convert points to cash in your account",
    points: "1,000 points = $10",
    color: "from-emerald-500 to-emerald-600",
    bgColor:
      "from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40",
    popular: true,
  },
  {
    icon: <Gift className="w-8 h-8 text-white" />,
    title: "Gift Cards",
    description: "Redeem for popular retailer gift cards",
    points: "500-2,000 points",
    color: "from-pink-500 to-pink-600",
    bgColor:
      "from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40",
  },
  {
    icon: <ShoppingBag className="w-8 h-8 text-white" />,
    title: "Shopping Discounts",
    description: "Get discounts on partner products",
    points: "200-1,000 points",
    color: "from-blue-500 to-blue-600",
    bgColor:
      "from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40",
  },
  {
    icon: <Plane className="w-8 h-8 text-white" />,
    title: "Travel Rewards",
    description: "Book flights and hotels with points",
    points: "5,000-50,000 points",
    color: "from-purple-500 to-purple-600",
    bgColor:
      "from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40",
  },
  {
    icon: <Coffee className="w-8 h-8 text-white" />,
    title: "Dining & Entertainment",
    description: "Redeem for restaurants and events",
    points: "300-1,500 points",
    color: "from-orange-500 to-orange-600",
    bgColor:
      "from-orange-100 to-orange-200 dark:from-orange-900/40 dark:to-orange-800/40",
  },
  {
    icon: <Star className="w-8 h-8 text-white" />,
    title: "Transfer Fee Credits",
    description: "Use points to pay transfer fees",
    points: "100 points = $1 credit",
    color: "from-yellow-500 to-yellow-600",
    bgColor:
      "from-yellow-100 to-yellow-200 dark:from-yellow-900/40 dark:to-yellow-800/40",
  },
];

const partnerBrands = [
  { name: "Amazon", logo: "🛒", category: "Shopping" },
  { name: "Starbucks", logo: "☕", category: "Dining" },
  { name: "Uber", logo: "🚗", category: "Transport" },
  { name: "Netflix", logo: "📺", category: "Entertainment" },
  { name: "Airbnb", logo: "🏠", category: "Travel" },
  { name: "Spotify", logo: "🎵", category: "Entertainment" },
  { name: "Target", logo: "🎯", category: "Shopping" },
  { name: "McDonald's", logo: "🍔", category: "Dining" },
];

const GetRewardedRedeem = () => {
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
          Redeem Your Points
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Turn your hard-earned points into valuable rewards. From cashback to
          gift cards, we offer flexible redemption options to suit your needs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {redeemOptions.map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card
              className={`bg-gradient-to-br ${option.bgColor} border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300 relative`}
            >
              {option.popular && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${option.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  {option.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {option.title}
                </CardTitle>
                <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                  {option.points}
                </div>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <p className="text-gray-700 dark:text-gray-300">
                  {option.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Partner Brands Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Partner Brands
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Redeem your points with these popular brands and retailers
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partnerBrands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{brand.logo}</div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                    {brand.name}
                  </h4>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    {brand.category}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Redemption Process Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Instant Redemption</h3>
            </div>
            <p className="text-lg mb-8 opacity-90">
              Redeem your points instantly with no processing delays. Get your
              rewards immediately after confirmation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <span>Select your reward</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <span>Confirm redemption</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <span>Get your reward instantly</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default GetRewardedRedeem;

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  Repeat,
  DollarSign,
  Users,
  Home,
  GraduationCap,
  Heart,
  Building,
  Globe,
  Settings,
} from "lucide-react";

const paymentTypes = [
  {
    icon: <Calendar className="w-8 h-8 text-white" />,
    title: "One-Time Payments",
    description:
      "Schedule a single payment for a specific date and time. Perfect for one-off transfers or future payments.",
    features: [
      "Set exact date and time",
      "Perfect for future payments",
      "No recurring commitment",
      "Full control over timing",
    ],
    color: "from-emerald-500 to-emerald-600",
    bgColor:
      "from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40",
  },
  {
    icon: <Repeat className="w-8 h-8 text-white" />,
    title: "Recurring Payments",
    description:
      "Set up automatic recurring transfers with flexible intervals. Ideal for regular payments and subscriptions.",
    features: [
      "Daily, weekly, monthly, yearly",
      "Automatic processing",
      "Custom end dates",
      "Easy modification",
    ],
    color: "from-blue-500 to-blue-600",
    bgColor:
      "from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/40",
  },
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Family Support",
    description:
      "Regular transfers to support family members abroad. Ensure consistent financial support.",
    features: [
      "Monthly family support",
      "Educational expenses",
      "Healthcare payments",
      "Emergency funds",
    ],
    color: "from-purple-500 to-purple-600",
    bgColor:
      "from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40",
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-white" />,
    title: "Education Payments",
    description:
      "Schedule tuition and educational expense payments. Never miss important academic deadlines.",
    features: [
      "Tuition payments",
      "Book and supply costs",
      "Semester-based scheduling",
      "Academic calendar sync",
    ],
    color: "from-orange-500 to-orange-600",
    bgColor:
      "from-orange-100 to-orange-200 dark:from-orange-900/40 dark:to-orange-800/40",
  },
  {
    icon: <Building className="w-8 h-8 text-white" />,
    title: "Business Payments",
    description:
      "Automate business-related payments and vendor transactions. Streamline your business finances.",
    features: [
      "Vendor payments",
      "Subscription services",
      "Utility bills",
      "Service fees",
    ],
    color: "from-indigo-500 to-indigo-600",
    bgColor:
      "from-indigo-100 to-indigo-200 dark:from-indigo-900/40 dark:to-indigo-800/40",
  },
  {
    icon: <Heart className="w-8 h-8 text-white" />,
    title: "Charitable Donations",
    description:
      "Set up regular donations to your favorite charities. Make a consistent impact with automated giving.",
    features: [
      "Monthly donations",
      "Multiple charities",
      "Tax-deductible tracking",
      "Impact reporting",
    ],
    color: "from-pink-500 to-pink-600",
    bgColor:
      "from-pink-100 to-pink-200 dark:from-pink-900/40 dark:to-pink-800/40",
  },
];

const useCases = [
  {
    title: "Rent Payments",
    description: "Never miss your monthly rent with automated payments",
    icon: <Home className="w-6 h-6" />,
  },
  {
    title: "Utility Bills",
    description: "Keep your utilities running with timely payments",
    icon: <DollarSign className="w-6 h-6" />,
  },
  {
    title: "International Support",
    description: "Support family and friends across borders",
    icon: <Globe className="w-6 h-6" />,
  },
];

const SchedulePaymentTypes = () => {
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
          Payment Scheduling Options
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Choose from flexible scheduling options designed to meet your specific
          needs. From one-time payments to recurring transfers, we&apos;ve got
          you covered.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {paymentTypes.map((type, index) => (
          <motion.div
            key={type.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card
              className={`bg-gradient-to-br ${type.bgColor} border-0 shadow-2xl h-full rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300`}
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${type.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
                >
                  {type.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {type.title}
                </CardTitle>
                <p className="text-gray-700 dark:text-gray-300">
                  {type.description}
                </p>
              </CardHeader>
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Key Features:
                </h4>
                <ul className="space-y-2">
                  {type.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${type.color} mt-2 flex-shrink-0`}
                      />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Use Cases Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Popular Use Cases
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover how others are using scheduled payments to simplify their
            financial life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-xl rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
                    {useCase.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {useCase.title}
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {useCase.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scheduling Benefits Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Flexible Scheduling</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Choose from multiple scheduling options to fit your lifestyle and
              financial needs. Set it once and let us handle the rest.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <Calendar className="w-4 h-4" />
                <span>One-time or recurring</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Repeat className="w-4 h-4" />
                <span>Daily to yearly intervals</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Settings className="w-4 h-4" />
                <span>Easy modifications</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentTypes;

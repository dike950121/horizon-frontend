import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Globe, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: <TrendingUp className="w-10 h-10 text-white" />,
    title: "Growth",
    desc: "Advance your career with learning, mentorship, and new opportunities.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Diversity",
    desc: "Work with a global, inclusive team that values every perspective.",
  },
  {
    icon: <Heart className="w-10 h-10 text-white" />,
    title: "Impact",
    desc: "Make a difference in the lives of millions around the world.",
  },
  {
    icon: <Clock className="w-10 h-10 text-white" />,
    title: "Flexibility",
    desc: "Enjoy flexible work arrangements and a healthy work-life balance.",
  },
];

const CareersBenefits = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
    {benefits.map((benefit, i) => (
      <motion.div
        key={benefit.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {benefit.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {benefit.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {benefit.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default CareersBenefits;

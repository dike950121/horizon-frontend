import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Code,
  Headphones,
  Settings,
  TrendingUp,
  Megaphone,
  DollarSign,
} from "lucide-react";
import { motion } from "framer-motion";

const opportunities = [
  {
    icon: <Code className="w-10 h-10 text-white" />,
    title: "Technology",
    desc: "Build innovative solutions that power global money transfers and financial services.",
  },
  {
    icon: <Headphones className="w-10 h-10 text-white" />,
    title: "Customer Support",
    desc: "Help customers worldwide with exceptional service and problem-solving skills.",
  },
  {
    icon: <Settings className="w-10 h-10 text-white" />,
    title: "Operations",
    desc: "Ensure smooth, secure, and efficient money transfer operations globally.",
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-white" />,
    title: "Sales",
    desc: "Drive growth and expand Horizon's reach to new markets and customers.",
  },
  {
    icon: <Megaphone className="w-10 h-10 text-white" />,
    title: "Marketing",
    desc: "Create compelling campaigns that connect people with our services worldwide.",
  },
  {
    icon: <DollarSign className="w-10 h-10 text-white" />,
    title: "Finance",
    desc: "Manage financial operations and ensure compliance across global markets.",
  },
];

const CareersOpportunities = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
    {opportunities.map((opportunity, i) => (
      <motion.div
        key={opportunity.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {opportunity.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {opportunity.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {opportunity.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default CareersOpportunities;

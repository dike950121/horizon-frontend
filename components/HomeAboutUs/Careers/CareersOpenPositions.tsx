import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Laptop, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const positions = [
  {
    icon: <Laptop className="w-8 h-8 text-emerald-500" />,
    title: "Software Engineer",
    location: "Remote / Global",
    desc: "Build scalable, secure financial technology for a global audience.",
  },
  {
    icon: <Users className="w-8 h-8 text-emerald-500" />,
    title: "Product Manager",
    location: "Seattle, WA / Remote",
    desc: "Lead product vision and strategy for innovative money transfer solutions.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
    title: "Compliance Analyst",
    location: "London, UK / Remote",
    desc: "Ensure regulatory compliance and risk management across markets.",
  },
  {
    icon: <MapPin className="w-8 h-8 text-emerald-500" />,
    title: "Customer Support Specialist",
    location: "Nairobi, Kenya / Remote",
    desc: "Deliver world-class support and solutions to our customers worldwide.",
  },
];

const CareersOpenPositions = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
    {positions.map((pos, i) => (
      <motion.div
        key={pos.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {pos.icon}
            </div>
            <CardTitle className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-1">
              {pos.title}
            </CardTitle>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {pos.location}
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-base text-gray-700 dark:text-gray-200 font-medium">
            {pos.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default CareersOpenPositions;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Users, Sparkles, Lock } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-white" />,
    title: "Trust",
    desc: "We earn your trust through transparency, reliability, and integrity in every transaction.",
  },
  {
    icon: <Users className="w-10 h-10 text-white" />,
    title: "Community",
    desc: "We connect and empower communities worldwide, making a positive impact beyond money transfer.",
  },
  {
    icon: <Sparkles className="w-10 h-10 text-white" />,
    title: "Innovation",
    desc: "We embrace technology and creativity to deliver seamless, modern, and efficient solutions.",
  },
  {
    icon: <Lock className="w-10 h-10 text-white" />,
    title: "Security",
    desc: "We protect your money and data with industry-leading security and constant vigilance.",
  },
];

const PhilosophyValues = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
    {values.map((value, i) => (
      <motion.div
        key={value.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {value.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {value.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {value.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default PhilosophyValues;

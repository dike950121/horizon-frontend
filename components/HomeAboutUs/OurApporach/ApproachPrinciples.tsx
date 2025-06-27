import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCheck, ShieldCheck, Sparkles, Globe } from "lucide-react";
import { motion } from "framer-motion";

const principles = [
  {
    icon: <UserCheck className="w-10 h-10 text-white" />,
    title: "Customer-Centric",
    desc: "We put our customers at the heart of every decision, ensuring their needs and satisfaction come first.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-white" />,
    title: "Compliance",
    desc: "We uphold the highest standards of regulatory compliance and ethical conduct in every market we serve.",
  },
  {
    icon: <Sparkles className="w-10 h-10 text-white" />,
    title: "Technology-Driven",
    desc: "We leverage cutting-edge technology to deliver fast, secure, and innovative money transfer solutions.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Global Accessibility",
    desc: "We make global money transfer accessible and inclusive for individuals and businesses everywhere.",
  },
];

const ApproachPrinciples = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
    {principles.map((principle, i) => (
      <motion.div
        key={principle.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {principle.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {principle.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {principle.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default ApproachPrinciples;

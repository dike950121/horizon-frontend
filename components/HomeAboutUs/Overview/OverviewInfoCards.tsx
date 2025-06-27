import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, ShieldCheck, Headphones, Zap } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: <Globe className="w-10 h-10 text-emerald-500" />,
    title: "Global Reach",
    desc: "Send money to over 100 countries instantly with competitive rates.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-emerald-500" />,
    title: "Secure Transfers",
    desc: "Your transactions are protected with industry-leading security.",
  },
  {
    icon: <Headphones className="w-10 h-10 text-emerald-500" />,
    title: "24/7 Support",
    desc: "Our support team is always here to help, day or night.",
  },
  {
    icon: <Zap className="w-10 h-10 text-emerald-500" />,
    title: "Fast Delivery",
    desc: "Experience lightning-fast transfers and real-time tracking.",
  },
];

const OverviewInfoCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
    {cards.map((card, i) => (
      <motion.div
        key={card.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {card.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {card.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {card.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default OverviewInfoCards;

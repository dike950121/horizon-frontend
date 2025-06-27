import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Flag, Users } from "lucide-react";
import { motion } from "framer-motion";

const regions = [
  {
    icon: <Flag className="w-10 h-10 text-white" />,
    title: "Africa",
    desc: "Empowering families and businesses across Africa with fast, reliable transfers.",
  },
  {
    icon: <Flag className="w-10 h-10 text-white" />,
    title: "Asia",
    desc: "Connecting Asian communities with global opportunities and support.",
  },
  {
    icon: <Flag className="w-10 h-10 text-white" />,
    title: "Europe",
    desc: "Serving Europe with secure, innovative, and accessible money transfer solutions.",
  },
  {
    icon: <Flag className="w-10 h-10 text-white" />,
    title: "Americas",
    desc: "Supporting families and businesses throughout North, Central, and South America.",
  },
  {
    icon: <Flag className="w-10 h-10 text-white" />,
    title: "Middle East",
    desc: "Facilitating growth and connection in the Middle East with trusted transfers.",
  },
];

const CommunitiesGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
    {regions.map((region, i) => (
      <motion.div
        key={region.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {region.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {region.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {region.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default CommunitiesGrid;

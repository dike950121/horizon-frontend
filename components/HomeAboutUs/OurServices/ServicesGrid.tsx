import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Send,
  DollarSign,
  FileText,
  Briefcase,
  Smartphone,
  CreditCard,
  Banknote,
  Repeat,
  Globe,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Send className="w-10 h-10 text-white" />,
    title: "Send Money",
    desc: "Fast, secure transfers to over 100 countries worldwide.",
  },
  {
    icon: <DollarSign className="w-10 h-10 text-white" />,
    title: "Receive Money",
    desc: "Easily receive funds from family, friends, or business partners.",
  },
  {
    icon: <FileText className="w-10 h-10 text-white" />,
    title: "Bill Payment",
    desc: "Pay your bills quickly and conveniently from anywhere.",
  },
  {
    icon: <Briefcase className="w-10 h-10 text-white" />,
    title: "Merchant Services",
    desc: "Solutions for businesses to accept and manage payments globally.",
  },
  {
    icon: <Smartphone className="w-10 h-10 text-white" />,
    title: "Mobile/Online Transfer",
    desc: "Transfer money anytime, anywhere using our digital platform.",
  },
  {
    icon: <Repeat className="w-10 h-10 text-white" />,
    title: "Cash Pickup",
    desc: "Pick up cash at thousands of locations worldwide.",
  },
  {
    icon: <Banknote className="w-10 h-10 text-white" />,
    title: "Bank Transfer",
    desc: "Direct transfers to bank accounts in multiple currencies.",
  },
  {
    icon: <CreditCard className="w-10 h-10 text-white" />,
    title: "Prepaid Card",
    desc: "Convenient, reloadable cards for everyday spending and travel.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Currency Exchange",
    desc: "Competitive rates for exchanging currencies securely.",
  },
];

const ServicesGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
    {services.map((service, i) => (
      <motion.div
        key={service.title}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-col items-center justify-center pb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
              {service.icon}
            </div>
            <CardTitle className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center mb-2">
              {service.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6 text-center text-lg text-gray-700 dark:text-gray-200 font-medium">
            {service.desc}
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);

export default ServicesGrid;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { motion } from "framer-motion";

const ContactInformation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
    >
      <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden">
        <CardHeader className="flex flex-col items-center justify-center pb-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center">
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-8 p-8">
          <div className="flex items-center gap-4 text-lg md:text-xl">
            <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-300" />
            <a
              href="mailto:bakary@horizontradingllc.net"
              className="underline hover:text-emerald-700 dark:hover:text-emerald-200"
            >
              bakary@horizontradingllc.net
            </a>
          </div>
          <div className="flex items-center gap-4 text-lg md:text-xl">
            <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-300" />
            <span>+1 (425) 971-6871</span>
            <span>+1 (206) 851-0069</span>
          </div>
          <div className="flex items-center gap-4 text-lg md:text-xl">
            <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-300" />
            <span>
              3717 196th Street SW Suite
              <br />
              206 Lynnwood WA 98036
            </span>
          </div>
          <Button
            className="w-full mt-8 text-lg md:text-xl font-bold py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 transition-all duration-200 shadow-lg rounded-xl"
            size="lg"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactInformation;

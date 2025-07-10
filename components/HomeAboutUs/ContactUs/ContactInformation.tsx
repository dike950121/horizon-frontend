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
      <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden max-w-md mx-auto">
        <CardHeader className="flex flex-col items-center justify-center pb-0">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg mb-3 sm:mb-4">
            <User className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          <CardTitle className="text-xl sm:text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 text-center">
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:gap-8 p-4 sm:p-8">
          <div className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl">
            <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-300" />
            <a
              href="mailto:bakary@horizontradingllc.net"
              className="underline hover:text-emerald-700 dark:hover:text-emerald-200"
            >
              bakary@horizontradingllc.net
            </a>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl">
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-300" />
            <span>+1 (425) 971-6871</span>
            <span>+1 (206) 851-0069</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl">
            <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-300" />
            <span>
              3717 196th Street SW Suite
              <br />
              206 Lynnwood WA 98036
            </span>
          </div>
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Button
              className="w-full mt-4 sm:mt-8 text-base sm:text-lg md:text-xl font-bold py-3 sm:py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 transition-all duration-200 shadow-lg rounded-xl"
              size="lg"
            >
              Get Started
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactInformation;

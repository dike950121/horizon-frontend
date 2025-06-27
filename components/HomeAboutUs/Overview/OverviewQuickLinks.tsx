import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Users, Briefcase, Phone, Mail, Globe, Lightbulb } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  {
    icon: <Lightbulb className="w-5 h-5 text-emerald-500" />,
    label: "Our Philosophy",
    href: "/our-philosophy",
  },
  {
    icon: <Globe className="w-5 h-5 text-emerald-500" />,
    label: "Our Approach",
    href: "/our-approach",
  },
  {
    icon: <Users className="w-5 h-5 text-emerald-500" />,
    label: "Global Communities",
    href: "/global-communities",
  },
  {
    icon: <Briefcase className="w-5 h-5 text-emerald-500" />,
    label: "Our Services",
    href: "/our-services",
  },
  {
    icon: <Briefcase className="w-5 h-5 text-emerald-500" />,
    label: "Careers",
    href: "/careers",
  },
  {
    icon: <Phone className="w-5 h-5 text-emerald-500" />,
    label: "Contact Us",
    href: "/contact-us",
  },
];

const OverviewQuickLinks = () => (
  <>
    {/* Quick Links Card */}
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
              <Globe className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              Quick Links
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors text-lg font-medium text-gray-700 dark:text-gray-200"
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>

    {/* Contact Card */}
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border border-emerald-200/50 dark:border-emerald-800/50 shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
              <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <CardTitle className="text-xl font-bold text-emerald-800 dark:text-emerald-200">
              Contact Horizon
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                  Customer Support
                </span>
                <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  +1 (425) 971-6871
                </span>
              </div>
              <p className="text-sm text-emerald-600 dark:text-emerald-300">
                24/7 support for all your money transfer needs
              </p>
            </div>
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                  Email
                </span>
                <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  support@horizontradingllc.net
                </span>
              </div>
              <p className="text-sm text-emerald-600 dark:text-emerald-300">
                Reach us anytime via email
              </p>
            </div>
            <div className="mt-6 p-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <h4 className="font-semibold text-emerald-800 dark:text-emerald-200 mb-1">
                    Visit Our Website
                  </h4>
                  <p className="text-sm text-emerald-600 dark:text-emerald-300">
                    <a
                      href="https://horizontradingllc.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-emerald-800 dark:hover:text-emerald-100"
                    >
                      horizontradingllc.net
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  </>
);

export default OverviewQuickLinks;

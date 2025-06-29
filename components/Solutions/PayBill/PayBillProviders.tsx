import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Zap,
  Droplets,
  Flame,
  Wifi,
  Tv,
  Shield,
  Building2,
  Globe,
} from "lucide-react";

const providers = [
  {
    category: "Utilities",
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    companies: [
      { name: "PowerGrid Inc.", logo: "⚡", status: "Available" },
      { name: "EnergyPlus", logo: "🔋", status: "Available" },
      { name: "GreenPower Co.", logo: "🌱", status: "Available" },
      { name: "City Electric", logo: "🏙️", status: "Available" },
    ],
  },
  {
    category: "Water & Gas",
    icon: <Droplets className="w-8 h-8 text-blue-500" />,
    companies: [
      { name: "AquaFlow", logo: "💧", status: "Available" },
      {
        name: "GasNet",
        logo: <Flame className="w-5 h-5 text-orange-500" />,
        status: "Available",
      },
      { name: "City Water", logo: "🚰", status: "Available" },
      { name: "PureFlow", logo: "🌊", status: "Coming Soon" },
    ],
  },
  {
    category: "Internet & Phone",
    icon: <Wifi className="w-8 h-8 text-purple-500" />,
    companies: [
      { name: "NetConnect", logo: "📡", status: "Available" },
      { name: "FiberFast", logo: "🔗", status: "Available" },
      { name: "Wireless Pro", logo: "📶", status: "Available" },
      { name: "DigitalNet", logo: "🌐", status: "Available" },
    ],
  },
  {
    category: "Entertainment",
    icon: <Tv className="w-8 h-8 text-pink-500" />,
    companies: [
      { name: "StreamTV", logo: "📺", status: "Available" },
      { name: "CableMax", logo: "📡", status: "Available" },
      { name: "Entertainment Plus", logo: "🎬", status: "Available" },
      { name: "MediaHub", logo: "🎥", status: "Coming Soon" },
    ],
  },
  {
    category: "Insurance",
    icon: <Shield className="w-8 h-8 text-emerald-500" />,
    companies: [
      { name: "SafeGuard Insurance", logo: "🛡️", status: "Available" },
      { name: "ProtectLife", logo: "💚", status: "Available" },
      { name: "SecureCover", logo: "🔒", status: "Available" },
      { name: "TrustShield", logo: "✅", status: "Coming Soon" },
    ],
  },
  {
    category: "Financial Services",
    icon: <Building2 className="w-8 h-8 text-indigo-500" />,
    companies: [
      { name: "CreditCard Pro", logo: "💳", status: "Available" },
      { name: "LoanExpress", logo: "💰", status: "Available" },
      { name: "BankDirect", logo: "🏦", status: "Available" },
      { name: "FinanceHub", logo: "📊", status: "Coming Soon" },
    ],
  },
];

const PayBillProviders = () => {
  return (
    <section className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Supported Bill Providers
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Pay bills from thousands of providers across multiple categories.
          We&apos;re constantly adding new providers to make bill payments
          easier for you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {providers.map((provider, index) => (
          <motion.div
            key={provider.category}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-2xl rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  {provider.icon}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {provider.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {provider.companies.map((company, companyIndex) => (
                    <motion.div
                      key={company.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: companyIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">
                          {typeof company.logo === "string"
                            ? company.logo
                            : company.logo}
                        </div>
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          {company.name}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          company.status === "Available"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300"
                        }`}
                      >
                        {company.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Global Coverage Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Global Coverage</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Pay bills from providers in over 100 countries with local payment
              methods and competitive exchange rates.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm opacity-80">
              <span>🇺🇸 United States</span>
              <span>🇨🇦 Canada</span>
              <span>🇬🇧 United Kingdom</span>
              <span>🇦🇺 Australia</span>
              <span>🇩🇪 Germany</span>
              <span>🇫🇷 France</span>
              <span>🇯🇵 Japan</span>
              <span>🇮🇳 India</span>
              <span>+ 92 more countries</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default PayBillProviders;

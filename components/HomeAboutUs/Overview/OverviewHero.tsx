import { motion } from "framer-motion";

const OverviewHero = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="text-center mb-20"
  >
    <h1 className="mb-4 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-4xl md:text-5xl lg:text-6xl">
      Welcome to Horizon Money Transfer
    </h1>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
      className="text-lg md:text-xl font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6"
    >
      Fast, secure, and global money transfers. Empowering communities and
      connecting families worldwide with trust and innovation.
    </motion.p>
  </motion.section>
);

export default OverviewHero;

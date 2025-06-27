import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const OverviewCTA = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
    className="text-center mt-12 mb-4"
  >
    <h2 className="mb-6 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
      Ready to experience the future of money transfer?
    </h2>
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      <Button
        size="lg"
        className="text-lg md:text-xl font-bold py-4 px-10 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 transition-all duration-200 shadow-lg rounded-xl"
      >
        Get Started
      </Button>
    </motion.div>
  </motion.section>
);

export default OverviewCTA;

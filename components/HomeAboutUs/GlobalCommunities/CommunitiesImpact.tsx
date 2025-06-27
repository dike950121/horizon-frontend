import { motion } from "framer-motion";
import Image from "next/image";

const CommunitiesImpact = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="flex flex-col md:flex-row items-center gap-12 bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl p-8 md:p-16"
  >
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-emerald-700 dark:text-emerald-300">
        Our Global Impact
      </h2>
      <blockquote className="text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6 border-l-4 border-emerald-400 pl-4">
        &quot;Horizon has helped me support my family back home with fast,
        secure transfers. I feel connected no matter where I am.&quot;
      </blockquote>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-4">
        From bustling cities to remote villages, Horizon empowers people
        everywhere to send and receive money with confidence. Our reach spans
        continents, cultures, and communities.
      </p>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Join millions who trust Horizon to connect their world.
      </p>
    </div>
    <div className="flex-1 flex justify-center">
      <Image
        src="/images/global-impact-map.jpg"
        alt="Horizon Global Impact Map"
        width={400}
        height={400}
        className="rounded-2xl shadow-2xl object-cover"
      />
    </div>
  </motion.section>
);

export default CommunitiesImpact;

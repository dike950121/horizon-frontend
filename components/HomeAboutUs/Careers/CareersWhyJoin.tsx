import { motion } from "framer-motion";
import Image from "next/image";

const CareersWhyJoin = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="flex flex-col md:flex-row items-center gap-12 bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl p-8 md:p-16"
  >
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-emerald-700 dark:text-emerald-300">
        Why Join Horizon
      </h2>
      <blockquote className="text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6 border-l-4 border-emerald-400 pl-4">
        &quot;Working at Horizon has been incredible. I love being part of a
        team that truly makes a difference in people&apos;s lives.&quot;
      </blockquote>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-4">
        Join a culture of innovation, collaboration, and impact. We offer
        competitive benefits, growth opportunities, and the chance to work on
        meaningful projects that connect the world.
      </p>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Be part of something bigger than yourself.
      </p>
    </div>
    <div className="flex-1 flex justify-center">
      <Image
        src="/images/careers-culture.jpg"
        alt="Horizon Team Culture"
        width={400}
        height={400}
        className="rounded-2xl shadow-2xl object-cover"
      />
    </div>
  </motion.section>
);

export default CareersWhyJoin;

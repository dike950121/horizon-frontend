import { motion } from "framer-motion";
import Image from "next/image";

const ServicesHowWeServe = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="flex flex-col md:flex-row items-center gap-12 bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl p-8 md:p-16"
  >
    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-emerald-700 dark:text-emerald-300">
        Service Excellence
      </h2>
      <blockquote className="text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6 border-l-4 border-emerald-400 pl-4">
        &quot;Horizon made sending money to my family simple and stress-free.
        Their support and reliability are unmatched.&quot;
      </blockquote>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-4">
        Our commitment to excellence means you get fast, secure, and transparent
        service every time. We listen, adapt, and innovate to meet your needs.
      </p>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Discover why millions trust Horizon for their financial needs.
      </p>
    </div>
    <div className="flex-1 flex justify-center">
      <Image
        src="/images/services-excellence.jpg"
        alt="Horizon Service Excellence"
        width={400}
        height={400}
        className="rounded-2xl shadow-2xl object-cover"
      />
    </div>
  </motion.section>
);

export default ServicesHowWeServe;

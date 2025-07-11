"use client"

import { motion } from "framer-motion"
import Image from "next/image"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function TermsOfServicePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative h-[calc(60vh)] overflow-hidden flex items-center justify-center text-center">
        <Image
          src="/placeholder.svg?height=800&width=1600"
          alt="Terms of Service"
          layout="fill"
          objectFit="cover"
          className="z-0"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.div
          className="relative z-20 container mx-auto px-4 text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-4xl lg:text-5xl font-bold mb-4">
            Terms of Service
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Understand the terms and conditions governing your use of our services.
          </motion.p>
        </motion.div>
      </section>
      {/* Content Section */}
      <section className="py-20 bg-slate-50">
        <motion.div
          className="container mx-auto px-4 max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold text-slate-900 mb-6">
            Agreement to Terms
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            These Terms of Service ("Terms") constitute a legally binding agreement made between you, whether personally
            or on behalf of an entity ("you"), and Horizon Trading and Investments ("Company," "we," "us," or "our"),
            concerning your access to and use of the Horizon Trading and Investments website as well as any other media
            form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto
            (collectively, the "Site").
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Intellectual Property Rights
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            Unless otherwise indicated, the Site is our proprietary property and all source code, databases,
            functionality, software, website designs, audio, video, text, photographs, and graphics on the Site
            (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks")
            are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            User Representations
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            By using the Site, you represent and warrant that: (1) all registration information you submit will be true,
            accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update
            such registration information as necessary; (3) you have the legal capacity and you agree to comply with
            these Terms of Use; (4) you are not a minor in the jurisdiction in which you reside.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Prohibited Activities
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            You may not access or use the Site for any purpose other than that for which we make the Site available. The
            Site may not be used in connection with any commercial endeavors except those that are specifically endorsed
            or approved by us.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Disclaimer
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            The Site is provided on an AS-IS and AS-AVAILABLE basis. You agree that your use of the Site and our
            Services will be at your sole risk. To the fullest extent permitted by law, we disclaim all warranties,
            express or implied, in connection with the Site and your use thereof.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Governing Law
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            These Terms of Use and your use of the Site are governed by and construed in accordance with the laws of the
            State of New York, applicable to agreements made and to be entirely performed within the State of New York,
            without regard to its conflict of law principles.
          </motion.p>

          <motion.p variants={itemVariants} className="text-lg text-slate-600">
            **Last updated:** July 11, 2025
          </motion.p>
        </motion.div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

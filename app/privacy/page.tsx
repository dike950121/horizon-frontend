"use client"

import { motion } from "framer-motion"
import Image from "next/image"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function PrivacyPolicyPage() {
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
          alt="Privacy Policy"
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
            Privacy Policy
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your data.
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
            Introduction
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            Horizon Trading and Investments ("we," "our," or "us") is committed to protecting the privacy and security
            of your personal information. This Privacy Policy describes how we collect, use, and disclose information
            when you visit our website, use our services, or interact with us.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Information We Collect
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-4">
            We may collect various types of information, including:
          </motion.p>
          <ul className="list-disc list-inside space-y-2 mb-8 text-lg text-slate-600">
            <motion.li variants={itemVariants}>
              **Personal Identifiable Information (PII):** Such as your name, email address, phone number, company name,
              and other contact details when you fill out forms, subscribe to newsletters, or contact us.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Usage Data:** Information about how you access and use our website, including your IP address, browser
              type, pages visited, and time spent on pages.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Cookies and Tracking Technologies:** We use cookies and similar technologies to track activity on our
              website and hold certain information.
            </motion.li>
          </ul>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            How We Use Your Information
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            We use the collected information for various purposes, including:
          </motion.p>
          <ul className="list-disc list-inside space-y-2 mb-8 text-lg text-slate-600">
            <motion.li variants={itemVariants}>To provide and maintain our services.</motion.li>
            <motion.li variants={itemVariants}>To improve and personalize your experience on our website.</motion.li>
            <motion.li variants={itemVariants}>
              To communicate with you, respond to inquiries, and send updates.
            </motion.li>
            <motion.li variants={itemVariants}>To analyze usage and trends to enhance our offerings.</motion.li>
            <motion.li variants={itemVariants}>To comply with legal obligations and protect our rights.</motion.li>
          </ul>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Data Security
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            We implement reasonable security measures to protect your personal information from unauthorized access,
            alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic
            storage is 100% secure.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Your Rights
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            Depending on your jurisdiction, you may have certain rights regarding your personal data, including the
            right to access, correct, or delete your information. Please contact us to exercise these rights.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Changes to This Policy
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
            Privacy Policy on this page.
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

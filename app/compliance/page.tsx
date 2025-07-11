"use client"

import { motion } from "framer-motion"
import Image from "next/image"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function CompliancePage() {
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
          alt="Compliance"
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
            Compliance
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Our unwavering commitment to regulatory adherence and ethical standards.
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
            Our Commitment to Compliance
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            At Horizon Trading and Investments, compliance is a cornerstone of our operations. We are dedicated to
            upholding the highest standards of regulatory adherence, ethical conduct, and corporate governance across
            all our global activities. Our robust compliance framework ensures that we operate with integrity,
            transparency, and accountability.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Regulatory Framework
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            We operate under strict adherence to international and local financial regulations, including but not
            limited to:
          </motion.p>
          <ul className="list-disc list-inside space-y-2 mb-8 text-lg text-slate-600">
            <motion.li variants={itemVariants}>
              **Anti-Money Laundering (AML) & Counter-Terrorist Financing (CTF):** Implementing rigorous policies and
              procedures to prevent illicit financial activities.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Know Your Customer (KYC):** Conducting thorough due diligence on all clients to ensure legitimate
              business relationships.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Data Protection & Privacy:** Complying with global data privacy regulations like GDPR and CCPA to
              safeguard client information.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Market Conduct & Integrity:** Adhering to fair and transparent market practices to maintain trust and
              stability.
            </motion.li>
            <motion.li variants={itemVariants}>
              **Sanctions Compliance:** Strict adherence to all international sanctions regimes.
            </motion.li>
          </ul>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Our Compliance Culture
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            Every employee at Horizon Trading and Investments is trained and committed to fostering a culture of
            compliance. We believe that a strong ethical foundation is essential for sustainable business growth and for
            protecting the interests of our clients, shareholders, and the broader financial system.
          </motion.p>

          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-900 mb-4">
            Contact Our Compliance Team
          </motion.h3>
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8">
            For any questions or concerns regarding our compliance practices, please do not hesitate to contact our
            dedicated compliance department.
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

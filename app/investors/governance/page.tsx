"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, ShieldCheck, Users, Scale, FileText } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function GovernancePage() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const governancePrinciples = [
    {
      title: "Board Structure",
      description: "Details on our diverse and experienced board of directors.",
      icon: Users,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Ethical Conduct",
      description: "Our commitment to integrity and responsible business practices.",
      icon: Scale,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Shareholder Rights",
      description: "Ensuring fair treatment and transparency for all shareholders.",
      icon: ShieldCheck,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Policies & Charters",
      description: "Access key governance documents and policies.",
      icon: FileText,
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative h-[calc(60vh)] overflow-hidden flex items-center justify-center text-center">
        <Image
          src="/placeholder.svg?height=800&width=1600"
          alt="Corporate Governance"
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
            Corporate Governance
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Our commitment to strong governance, transparency, and ethical leadership.
          </motion.p>
        </motion.div>
      </section>
      {/* Governance Principles Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Governance Framework</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We adhere to the highest standards of corporate governance to ensure accountability and long-term value
              creation.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {governancePrinciples.map((principle, index) => {
              const IconComponent = principle.icon
              return (
                <motion.div key={index} variants={cardVariants}>
                  <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                    <Image
                      src={principle.image || "/placeholder.svg"}
                      alt={principle.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                      <IconComponent className="h-8 w-8 text-white mb-3" />
                      <CardTitle className="text-white text-2xl mb-2">{principle.title}</CardTitle>
                      <CardDescription className="text-slate-200 mb-4">{principle.description}</CardDescription>
                      <Button
                        variant="outline"
                        className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                      >
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>
      {/* Governance Statement */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Commitment to Good Governance</h2>
            <p className="text-lg text-slate-600 mb-6">
              At Horizon Trading and Investments, robust corporate governance is fundamental to our long-term success
              and our ability to build trust with all stakeholders. We are committed to maintaining a governance
              framework that promotes transparency, accountability, and responsible decision-making across all levels of
              our organization.
            </p>
            <p className="text-lg text-slate-600">
              Our board of directors, management, and employees are dedicated to upholding the highest ethical standards
              and ensuring compliance with all applicable laws and regulations, fostering a culture of integrity and
              excellence.
            </p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Governance Commitment"
              width={600}
              height={400}
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </motion.div>
        </motion.div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

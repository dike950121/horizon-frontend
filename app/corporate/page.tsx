"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Users, Building2, Handshake, Globe } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function CorporatePage() {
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

  const corporatePillars = [
    {
      title: "Our Team",
      description: "Meet the diverse and expert team driving our success.",
      icon: Users,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Corporate Structure",
      description: "Understand the organization and leadership of Horizon.",
      icon: Building2,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Partnerships",
      description: "Our strategic alliances and collaborations worldwide.",
      icon: Handshake,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Global Presence",
      description: "Our offices and operations spanning continents.",
      icon: Globe,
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
          alt="Corporate Overview"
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
            Corporate Overview
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Discover the foundation of Horizon Trading and Investments.
          </motion.p>
        </motion.div>
      </section>
      {/* Corporate Pillars Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Pillars of Our Organization</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our strength lies in our people, structure, partnerships, and global reach.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {corporatePillars.map((pillar, index) => {
              const IconComponent = pillar.icon
              return (
                <motion.div key={index} variants={cardVariants}>
                  <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                    <Image
                      src={pillar.image || "/placeholder.svg"}
                      alt={pillar.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                      <IconComponent className="h-8 w-8 text-white mb-3" />
                      <CardTitle className="text-white text-2xl mb-2">{pillar.title}</CardTitle>
                      <CardDescription className="text-slate-200 mb-4">{pillar.description}</CardDescription>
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
      {/* Our Vision & Mission */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision & Mission</h2>
            <p className="text-lg text-slate-600 mb-6">
              **Our Mission:** To empower businesses worldwide by providing innovative financial solutions, expert
              guidance, and strategic partnerships that drive sustainable growth and create lasting value across diverse
              industries and global markets.
            </p>
            <p className="text-lg text-slate-600">
              **Our Vision:** To be the world's most trusted and innovative financial services partner, recognized for
              our expertise, integrity, and commitment to transforming the way businesses access capital and manage
              financial opportunities.
            </p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Vision and Mission"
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

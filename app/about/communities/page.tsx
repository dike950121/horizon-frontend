"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Globe, Users, Heart, Building2 } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function CommunitiesPage() {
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

  const communityInitiatives = [
    {
      title: "Global Outreach Programs",
      description: "Supporting education and economic development worldwide.",
      icon: Globe,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Local Community Engagement",
      description: "Active participation in local initiatives and partnerships.",
      icon: Users,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Sustainable Development",
      description: "Investing in projects that promote environmental and social well-being.",
      icon: Heart,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Employee Volunteerism",
      description: "Encouraging our team to contribute to causes they care about.",
      icon: Building2,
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
          alt="Global Communities"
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
            Global Communities
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Our commitment extends beyond finance to fostering positive impact in communities worldwide.
          </motion.p>
        </motion.div>
      </section>
      {/* Community Initiatives Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Community Initiatives</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We believe in giving back and actively participating in the well-being of the communities we serve
              globally.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {communityInitiatives.map((initiative, index) => {
              const IconComponent = initiative.icon
              return (
                <motion.div key={index} variants={cardVariants}>
                  <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                    <Image
                      src={initiative.image || "/placeholder.svg"}
                      alt={initiative.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                      <IconComponent className="h-8 w-8 text-white mb-3" />
                      <CardTitle className="text-white text-2xl mb-2">{initiative.title}</CardTitle>
                      <CardDescription className="text-slate-200 mb-4">{initiative.description}</CardDescription>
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
      {/* Our Impact */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Making a Tangible Impact</h2>
            <p className="text-lg text-slate-600 mb-6">
              Horizon Trading and Investments is dedicated to making a positive and lasting impact on the communities
              where we operate and beyond. We believe that a thriving global economy is intrinsically linked to healthy,
              educated, and empowered communities.
            </p>
            <p className="text-lg text-slate-600">
              Through strategic partnerships, employee volunteer programs, and direct investments in social and
              environmental initiatives, we strive to contribute to sustainable development and create a better future
              for everyone.
            </p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Our Impact"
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

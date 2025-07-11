"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, Lightbulb, Award, Globe } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function CareersPage() {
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

  const careerBenefits = [
    {
      title: "Professional Growth",
      description: "Opportunities for continuous learning and career advancement.",
      icon: Award,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Collaborative Culture",
      description: "Work in a supportive and inclusive environment.",
      icon: Users,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Innovation & Impact",
      description: "Contribute to cutting-edge financial solutions.",
      icon: Lightbulb,
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Global Opportunities",
      description: "Be part of a diverse team with international reach.",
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
          alt="Careers at Horizon"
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
            Careers at Horizon
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Join a global leader in finance and investment. Shape your future with us.
          </motion.p>
        </motion.div>
      </section>
      {/* Why Join Us Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Why Join Horizon?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We offer a dynamic environment where talent thrives, innovation is celebrated, and impact is made.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {careerBenefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div key={index} variants={cardVariants}>
                  <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                    <Image
                      src={benefit.image || "/placeholder.svg"}
                      alt={benefit.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                      <IconComponent className="h-8 w-8 text-white mb-3" />
                      <CardTitle className="text-white text-2xl mb-2">{benefit.title}</CardTitle>
                      <CardDescription className="text-slate-200 mb-4">{benefit.description}</CardDescription>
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
      {/* Current Openings */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Current Openings</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Explore exciting opportunities to grow your career with a global leader.
            </p>
          </div>

          <div className="space-y-6 max-w-3xl mx-auto">
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 p-6 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-slate-800">Senior Financial Analyst</h3>
                <p className="text-slate-600">New York, NY | Full-time</p>
              </div>
              <Link href="/careers/apply/senior-financial-analyst">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 p-6 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-slate-800">Trade Finance Specialist</h3>
                <p className="text-slate-600">London, UK | Full-time</p>
              </div>
              <Link href="/careers/apply/trade-finance-specialist">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="bg-slate-50 p-6 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-slate-800">Investment Portfolio Manager</h3>
                <p className="text-slate-600">Singapore | Full-time</p>
              </div>
              <Link href="/careers/apply/investment-portfolio-manager">
                <Button variant="outline">Apply Now</Button>
              </Link>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link href="/careers/all-openings">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                View All Openings
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

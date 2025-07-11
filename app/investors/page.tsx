"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BarChart3, Building, Handshake, DollarSign } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function InvestorsPage() {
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

  const investorResources = [
    {
      title: "Annual Reports",
      description: "Access our comprehensive financial performance reports.",
      icon: Building,
      href: "/investors/annual-report",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Corporate Governance",
      description: "Learn about our commitment to ethical leadership.",
      icon: Handshake,
      href: "/investors/governance",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Financial Highlights",
      description: "Key financial data and performance indicators.",
      icon: DollarSign,
      href: "/investors/financial-highlights", // This will redirect to developing
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Press Releases",
      description: "Stay updated with our latest news and announcements.",
      icon: BarChart3,
      href: "/media",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative h-[calc(60vh)] overflow-hidden flex items-center justify-center text-center">
        <Image src="/images/investment.png" alt="Investor Relations" layout="fill" objectFit="cover" className="z-0" />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.div
          className="relative z-20 container mx-auto px-4 text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-4xl lg:text-5xl font-bold mb-4">
            Investor Relations
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Dedicated to providing transparent and timely information to our valued investors.
          </motion.p>
        </motion.div>
      </section>
      {/* Key Information Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Key Investor Resources</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Access essential documents and information about Horizon Trading and Investments' financial performance
              and governance.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {investorResources.map((resource, index) => {
              const IconComponent = resource.icon
              return (
                <motion.div key={index} variants={cardVariants}>
                  <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                    <Image
                      src={resource.image || "/placeholder.svg"}
                      alt={resource.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                      <IconComponent className="h-8 w-8 text-white mb-3" />
                      <CardTitle className="text-white text-2xl mb-2">{resource.title}</CardTitle>
                      <CardDescription className="text-slate-200 mb-4">{resource.description}</CardDescription>
                      <Link href={resource.href}>
                        <Button
                          variant="outline"
                          className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                        >
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>
      {/* Financial Overview */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Financial Strength</h2>
            <p className="text-lg text-slate-600 mb-6">
              Horizon Trading and Investments maintains a strong financial position, driven by diversified revenue
              streams, prudent risk management, and strategic investments across global markets. Our consistent
              performance reflects our commitment to delivering long-term value to our shareholders.
            </p>
            <p className="text-lg text-slate-600">
              We are dedicated to transparency and open communication with our investor community, providing regular
              updates on our financial health and strategic direction.
            </p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Financial Strength"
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

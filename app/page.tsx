"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function HomePage() {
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

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section with Video Background */}
      {/* Adjusted height to be full screen minus header height */}
      <section className="relative h-[calc(100vh-80px)] overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://client-website-roan-two.vercel.app/Final.mp4"
          loop
          muted
          autoPlay
          playsInline
          preload="auto"
        >
          Your browser does not support the video tag.
        </video>

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Hero Content */}
        <motion.div
          className="relative z-10 container mx-auto px-4 py-24 lg:py-32 flex flex-col items-center justify-center h-full text-white text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h1 variants={itemVariants} className="text-4xl lg:text-6xl font-bold mb-6">
              Global. Trusted. Horizon.
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl lg:text-2xl text-blue-100 mb-8">
              Strategic Investment In Every Direction
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
              >
                Contact Us Today
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>
      {/* Key Statistics */}
      <section className="py-16 bg-slate-50">
        <motion.div
          className="container mx-auto px-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div variants={itemVariants} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">27+</div>
              <div className="text-slate-600">Financial Services</div>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">30+</div>
              <div className="text-slate-600">Industries Served</div>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">20+</div>
              <div className="text-slate-600">Funding Solutions</div>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">Global</div>
              <div className="text-slate-600">Reach & Impact</div>
            </motion.div>
          </div>
        </motion.div>
      </section>
      {/* Core Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Comprehensive Financial Solutions</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From agricultural finance to wealth management, we provide tailored solutions across diverse industries
              and global markets.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={cardVariants}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <CardHeader className="p-0">
                  <Image
                    src="/images/gtf.png"
                    alt="Global Trade Finance"
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <CardTitle className="text-xl mb-2">Trade Finance</CardTitle>
                  <CardDescription>
                    Comprehensive trade financing solutions including letters of credit, export finance, and
                    cross-border payments.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={cardVariants}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <CardHeader className="p-0">
                  <Image
                    src="/images/investment.png"
                    alt="Investment Management"
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <CardTitle className="text-xl mb-2">Investment Management</CardTitle>
                  <CardDescription>
                    Professional asset management and investment solutions tailored to institutional and individual
                    clients.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={cardVariants}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <CardHeader className="p-0">
                  <Image
                    src="/images/infrastructure.png"
                    alt="Global Industries"
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <CardTitle className="text-xl mb-2">Global Industries</CardTitle>
                  <CardDescription>
                    Serving 30+ industries from agriculture and manufacturing to technology and healthcare worldwide.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={cardVariants}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <CardHeader className="p-0">
                  <Image
                    src="/images/finance.png"
                    alt="Business Solutions"
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <CardTitle className="text-xl mb-2">Business Solutions</CardTitle>
                  <CardDescription>
                    Working capital, equipment finance, and specialized lending programs for businesses of all sizes.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* Featured Industries */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our expertise spans across diverse sectors, providing specialized financial solutions for each industry's
              unique needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "Agriculture",
              "Aviation",
              "Banking",
              "Construction",
              "E-Commerce",
              "Energy",
              "Healthcare",
              "Manufacturing",
              "Mining",
              "Transportation",
              "Technology",
              "Hospitality",
            ].map((industry) => (
              <div
                key={industry}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="font-semibold text-slate-800">{industry}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/industries">
              <Button variant="outline" size="lg">
                View All 30+ Industries
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Grow Your Business?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Partner with Horizon Trading and Investments for comprehensive financial solutions tailored to your industry
            and business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
              Get Started Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

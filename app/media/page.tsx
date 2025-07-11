"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Newspaper, Video, Mic, Download } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function MediaPage() {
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

  const mediaResources = [
    {
      title: "Press Releases",
      description: "Stay updated with our latest news and announcements.",
      icon: Newspaper,
      href: "/media/press-releases", // This will redirect to developing
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Videos & Webinars",
      description: "Watch our insights and event recordings.",
      icon: Video,
      href: "/media/videos", // This will redirect to developing
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Podcasts",
      description: "Listen to expert discussions on finance and markets.",
      icon: Mic,
      href: "/media/podcasts", // This will redirect to developing
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Media Kit",
      description: "Download our brand assets and company information.",
      icon: Download,
      href: "/media/kit", // This will redirect to developing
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
          alt="Media Center"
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
            Media Center
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Your source for Horizon Trading and Investments' news, insights, and resources.
          </motion.p>
        </motion.div>
      </section>
      {/* Media Resources Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Explore Our Media Resources</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Access our latest press releases, videos, podcasts, and media kits.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {mediaResources.map((resource, index) => {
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
      {/* Contact Media Relations */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Media Relations</h2>
            <p className="text-lg text-slate-600 mb-6">
              For media inquiries, interviews, or additional information, please contact our media relations team. We
              are available to assist journalists and provide timely responses.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Contact Media Relations"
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

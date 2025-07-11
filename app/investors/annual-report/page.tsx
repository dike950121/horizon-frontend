"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { FileText, Download } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function AnnualReportPage() {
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

  const reports = [
    {
      year: "2023",
      description: "Comprehensive review of our financial performance and strategic initiatives.",
      file: "/placeholder.pdf",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      year: "2022",
      description: "Detailed insights into our market position and operational achievements.",
      file: "/placeholder.pdf",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      year: "2021",
      description: "Analysis of our growth trajectory and key financial metrics.",
      file: "/placeholder.pdf",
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
          alt="Annual Reports"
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
            Annual Reports
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            Access our comprehensive financial performance and strategic reports.
          </motion.p>
        </motion.div>
      </section>
      {/* Reports List */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Financial Reports</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Download our annual reports to gain detailed insights into our financial health and strategic direction.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {reports.map((report, index) => (
              <motion.div key={index} variants={cardVariants}>
                <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                  <Image
                    src={report.image || "/placeholder.svg"}
                    alt={`Annual Report ${report.year}`}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                    <FileText className="h-8 w-8 text-white mb-3" />
                    <CardTitle className="text-white text-2xl mb-2">Annual Report {report.year}</CardTitle>
                    <CardDescription className="text-slate-200 mb-4">{report.description}</CardDescription>
                    <a href={report.file} download={`Horizon_Annual_Report_${report.year}.pdf`}>
                      <Button
                        variant="outline"
                        className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                      >
                        Download <Download className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

import { ArrowRight, Building2, DollarSign, Globe, TrendingUp } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section" // Import the new component

export default function ServicesPage() {
  const services = [
    {
      title: "Agricultural & Agribusinesses",
      description: "Specialized financing solutions for agricultural operations and agribusiness ventures.",
      icon: "🌾",
      category: "Agriculture",
    },
    {
      title: "Asset Management",
      description: "Professional management of investment portfolios and financial assets.",
      icon: "📊",
      category: "Investment",
    },
    {
      title: "Trade Finance",
      description: "Comprehensive trade financing including letters of credit and export finance.",
      icon: "🚢",
      category: "Trade",
    },
    {
      title: "Commercial Lending",
      description: "Business loans and credit facilities for commercial enterprises.",
      icon: "🏢",
      category: "Lending",
    },
    {
      title: "Investment Management",
      description: "Strategic investment solutions and portfolio management services.",
      icon: "💼",
      category: "Investment",
    },
    {
      title: "Project Finance",
      description: "Long-term financing for large-scale infrastructure and industrial projects.",
      icon: "🏗️",
      category: "Finance",
    },
    {
      title: "Foreign Exchange",
      description: "Currency exchange services and foreign exchange risk management.",
      icon: "💱",
      category: "Currency",
    },
    {
      title: "Equipment Finance",
      description: "Financing solutions for machinery, equipment, and technology purchases.",
      icon: "⚙️",
      category: "Equipment",
    },
    {
      title: "Supply Chain Finance",
      description: "Working capital solutions to optimize supply chain operations.",
      icon: "🔗",
      category: "Supply Chain",
    },
    {
      title: "Islamic Finance",
      description: "Sharia-compliant financial products and services.",
      icon: "🕌",
      category: "Specialized",
    },
    {
      title: "Wealth Management",
      description: "Comprehensive wealth planning and management for high-net-worth clients.",
      icon: "💎",
      category: "Wealth",
    },
    {
      title: "Maritime Finance",
      description: "Specialized financing for shipping, ports, and maritime infrastructure.",
      icon: "⚓",
      category: "Maritime",
    },
  ]

  const allServices = [
    "Agricultural & Agribusinesses",
    "Agricultural Cooperatives",
    "Asset Management",
    "Cash Management",
    "Construction Finance",
    "Consumer Lending",
    "Commercial Lending",
    "E-Commerce",
    "Equipment Finance",
    "Islamic Finance",
    "Foreign Exchange",
    "Import/Export Finance",
    "Institutional Finance",
    "Investment Management",
    "Institutional Investment",
    "Insurance",
    "Maritime Finance",
    "Municipal Funding",
    "Project Finance",
    "Public Private Partnership (PPP)",
    "Purchase Order Finance",
    "Retirement Risk & Management",
    "Supply Chain Finance",
    "Trade Finance",
    "Trade & Investments Promotions",
    "Technology",
    "Wealth Management",
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-slate-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Our Financial Services</h1>
            <p className="text-xl text-slate-600 mb-8">
              Comprehensive financial solutions across 27+ specialized services, tailored to meet the unique needs of
              businesses worldwide.
            </p>
          </div>
        </div>
      </section>
      {/* Featured Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Featured Services</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our most popular and comprehensive financial services designed to drive business growth and success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <div className="text-sm text-blue-600 font-medium">{service.category}</div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{service.description}</CardDescription>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* All Services List */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Complete Service Portfolio</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our full range of 27+ financial services covering every aspect of business finance and investment needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allServices.map((service, index) => (
              <Link
                key={index}
                href={`/services/${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-600"
              >
                <div className="font-semibold text-slate-800 hover:text-blue-600 transition-colors">{service}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Service Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Service Categories</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our services are organized into key categories to help you find the right solution for your business
              needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle>Trade & Finance</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Trade finance, import/export finance, letters of credit, and international payment solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle>Investment Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Asset management, investment management, institutional investment, and wealth management solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle>Lending Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Commercial lending, consumer lending, equipment finance, and specialized financing programs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>Specialized Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Islamic finance, maritime finance, agricultural finance, and industry-specific solutions.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Explore Our Services?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our experts to discuss how our comprehensive financial services can support your business goals and
            drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
              Schedule Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

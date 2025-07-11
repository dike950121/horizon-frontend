"use client"
import { ContactSection } from "@/components/contact-section" // Import the new component
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-slate-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Contact Us</h1>
            <p className="text-xl text-slate-600 mb-8">
              Ready to discuss your financial needs? Our expert team is here to help you find the right solutions for
              your business.
            </p>
          </div>
        </div>
      </section>

      {/* Replaced existing contact form with the new ContactSection */}
      <ContactSection />

      {/* Regional Offices */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Global Presence</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              With offices and partners worldwide, we're positioned to serve your business needs across multiple time
              zones and markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>North America</CardTitle>
                <CardDescription>New York (HQ), Toronto, Mexico City</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Serving the Americas with comprehensive financial services and trade finance solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Europe</CardTitle>
                <CardDescription>London, Frankfurt, Amsterdam</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  European operations focused on cross-border trade and investment management services.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Asia Pacific</CardTitle>
                <CardDescription>Singapore, Hong Kong, Dubai</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Strategic presence in key Asian markets supporting regional trade and investment activities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

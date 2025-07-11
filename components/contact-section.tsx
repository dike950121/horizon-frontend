"use client"

import type React from "react"
import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    interest: "",
    // Removed message field
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We will get back to you soon.")
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      interest: "",
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-slate-100">
      {" "}
      {/* Reduced py-20 to py-16 */}
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          {" "}
          {/* Reduced mb-16 to mb-12 */}
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Get in Touch With Us</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We're here to help. Fill out the form below or reach out directly using our contact information.
          </p>
        </div>

        <div className="grid lg:grid-cols-[3fr_1fr] gap-12 items-center max-w-5xl mx-auto">
          {/* Contact Form */}
          <Card className="border-0 shadow-xl bg-blue-700 text-white p-8">
            <CardHeader className="text-center mb-8">
              <CardTitle className="text-3xl font-bold text-white">Contact Us</CardTitle>
              <CardDescription className="text-blue-200">
                Fill out the form and our team will get back to you shortly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-white">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      placeholder="First Name"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-white">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      placeholder="Last Name"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-white">
                      Email (Required)
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      placeholder="Email"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white">
                      Phone (Required)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                      placeholder="Phone"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company" className="text-white">
                      Company
                    </Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      placeholder="Company"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="address" className="text-white">
                      Address
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="Address"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="text-white">
                      City
                    </Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="City"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state" className="text-white">
                      State
                    </Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      placeholder="State"
                      className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="zip" className="text-white">
                    ZIP
                  </Label>
                  <Input
                    id="zip"
                    value={formData.zip}
                    onChange={(e) => handleChange("zip", e.target.value)}
                    placeholder="ZIP"
                    className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300"
                  />
                </div>

                <div>
                  <Label htmlFor="interest" className="text-white">
                    I Am Interested in
                  </Label>
                  <Select onValueChange={(value) => handleChange("interest", value)} value={formData.interest}>
                    <SelectTrigger className="bg-white text-slate-900 border-blue-500 focus:ring-blue-300">
                      <SelectValue placeholder="General Inquiry" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-slate-900">
                      <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                      <SelectItem value="trade-finance">Trade Finance</SelectItem>
                      <SelectItem value="investment-management">Investment Management</SelectItem>
                      <SelectItem value="asset-management">Asset Management</SelectItem>
                      <SelectItem value="commercial-lending">Commercial Lending</SelectItem>
                      <SelectItem value="project-finance">Project Finance</SelectItem>
                      <SelectItem value="equipment-finance">Equipment Finance</SelectItem>
                      <SelectItem value="supply-chain-finance">Supply Chain Finance</SelectItem>
                      <SelectItem value="wealth-management">Wealth Management</SelectItem>
                      <SelectItem value="careers">Careers</SelectItem>
                      <SelectItem value="media-inquiry">Media Inquiry</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Removed "Your Message" part */}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Submit
                </Button>
              </form>
            </CardContent>
          </Card>
          {/* Contact Information */}
          <Card className="border-0 shadow-xl bg-blue-800 text-white p-8 flex flex-col justify-between">
            <div>
              <CardHeader className="mb-8">
                <CardTitle className="text-3xl font-bold text-white">Contact Information</CardTitle>
                <CardDescription className="text-blue-200">
                  Reach out to us directly through our main channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Email</p>
                    <a
                      href="mailto:info@horizontrading.com"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      info@horizontrading.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Phone</p>
                    <a href="tel:+15551234567" className="text-blue-200 hover:text-white transition-colors">
                      +1 (555) 123-4567
                    </a>
                    <br />
                    <a href="tel:+18001234567" className="text-blue-200 hover:text-white transition-colors">
                      +1 (800) 123-4567 (Toll Free)
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Headquarters</p>
                    <p className="text-blue-200">
                      123 Financial District
                      <br />
                      New York, NY 10004
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </CardContent>
            </div>
            <div className="mt-8">
              <Button
                size="lg"
                className="w-full bg-white text-blue-700 hover:bg-blue-100 font-semibold shadow-md hover:shadow-lg transition-all"
              >
                Get Started
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

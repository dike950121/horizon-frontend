"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import {
  Menu,
  User,
  Target,
  Star,
  Users,
  Grid3X3,
  Briefcase,
  MessageCircle,
  Building,
  Handshake,
  BarChart3,
  ChevronDown,
  ArrowRight,
  Leaf,
  Ship,
  PieChart,
  Wallet,
  HardHat,
  CreditCard,
  BanknoteIcon as Bank,
  ShoppingCart,
  Wrench,
  MoonStar,
  Repeat,
  TrendingUp,
  ShieldCheck,
  Anchor,
  MapIcon as City,
  ClipboardList,
  Megaphone,
  Laptop,
  Gem,
  Bone,
  Plane,
  Sparkles,
  Atom,
  LineChart,
  Utensils,
  TreePine,
  HeartPulse,
  ScrollText,
  Hotel,
  Car,
  Factory,
  Drumstick,
  Stethoscope,
  Pickaxe,
  Train,
  Phone,
  Droplet,
  Package,
  Zap,
  Receipt,
  BadgeCheck,
  Send,
  FileCheck,
  FileIcon as FileInvoice,
  MilkIcon as Cow,
  SproutIcon as Seed,
  Tractor,
  Fish,
  Flower,
  Rocket,
  Globe,
  FileText,
  Clock,
  Truck,
  Shield,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const aboutUsItems = [
    { title: "Overview", href: "/about", icon: User, description: "Learn about our company" },
    { title: "Our Philosophy", href: "/about/philosophy", icon: Target, description: "Our core beliefs and values" },
    { title: "Our Approach", href: "/about/approach", icon: Star, description: "How we serve our clients" },
    { title: "Global Communities", href: "/about/communities", icon: Users, description: "Our worldwide presence" },
    { title: "Our Services", href: "/services", icon: Grid3X3, description: "Complete service portfolio" },
    { title: "Careers", href: "/careers", icon: Briefcase, description: "Join our team" },
    { title: "Contact Us", href: "/contact", icon: MessageCircle, description: "Get in touch with us" },
  ]

  const services = [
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

  const industries = [
    "Agriculture",
    "Animal Nutrition",
    "Aviation",
    "Banking",
    "Beauty and Cosmetics",
    "Bioindustrial",
    "Capital Market",
    "Construction",
    "E-Commerce",
    "Electricity & Energy",
    "Export Finance Guarantee",
    "Export Credit",
    "Food and Beverage",
    "Forestry",
    "Health Care",
    "Government Contract / Procurement",
    "Hotel and Hospitality",
    "Leasing",
    "Logistics",
    "Lumber/Timber",
    "Manufacturing and Processing",
    "Meat and Poultry",
    "Medical and Nursing",
    "Mining",
    "Municipalities",
    "Staffing / Temp Agencies",
    "Transportation",
    "Telecommunications",
    "Water and Sewage",
    "Wholesale / Distribution",
  ]

  const tradeFundingSolutions = [
    "Account Receivable Finance",
    "Access to Working Capital",
    "Business Line of Credit",
    "Credit Solution",
    "Country Risk Management",
    "Export Finance Guarantee",
    "Export Credit Insurance",
    "Letter of Credit",
    "Minority-Owned Business Finance",
    "Invoice Finance",
    "Payment Solution",
    "Project Finance",
    "Purchase Order Finance",
    "Remittance and Cross-Border Payment",
    "Trade Finance",
    "Climate and Renewable Energy",
    "Import/Export Bank Loans",
  ]

  const farmLoans = [
    "Lumber/Timber",
    "Livestock",
    "Minority Farmers",
    "Young, Beginning, and Small Farmers",
    "Farm Equipment/Lease",
    "Fish Farms",
    "Horticulture",
  ]

  const sbaPrograms = [
    "SBA 7A",
    "SBA Express",
    "SBA Export Express",
    "Export Working Capital",
    "International Trade",
    "SBA CAP Lines",
  ]

  const investorRelationsItems = [
    { title: "Overview", href: "/investors", icon: BarChart3, description: "Investor information" },
    { title: "Annual Report", href: "/investors/annual-report", icon: Building, description: "Financial reports" },
    {
      title: "Corporate Governance",
      href: "/investors/governance",
      icon: Handshake,
      description: "Governance policies",
    },
  ]

  // Helper function to get icon for services
  const getServiceIcon = (service: string) => {
    switch (service) {
      case "Agricultural & Agribusinesses":
      case "Agricultural Cooperatives":
        return Leaf
      case "Asset Management":
        return PieChart
      case "Cash Management":
        return Wallet
      case "Construction Finance":
        return HardHat
      case "Consumer Lending":
        return CreditCard
      case "Commercial Lending":
        return Bank
      case "E-Commerce":
        return ShoppingCart
      case "Equipment Finance":
        return Wrench
      case "Islamic Finance":
        return MoonStar
      case "Foreign Exchange":
        return Repeat
      case "Import/Export Finance":
        return Ship
      case "Institutional Finance":
      case "Institutional Investment":
        return Building
      case "Investment Management":
        return TrendingUp
      case "Insurance":
        return ShieldCheck
      case "Maritime Finance":
        return Anchor
      case "Municipal Funding":
        return City
      case "Project Finance":
        return HardHat
      case "Public Private Partnership (PPP)":
        return Users
      case "Purchase Order Finance":
        return ClipboardList
      case "Retirement Risk & Management":
        return Clock
      case "Supply Chain Finance":
        return Truck
      case "Trade Finance":
        return Ship
      case "Trade & Investments Promotions":
        return Megaphone
      case "Technology":
        return Laptop
      case "Wealth Management":
        return Gem
      default:
        return Briefcase
    }
  }

  // Helper function to get icon for industries
  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case "Agriculture":
        return Leaf
      case "Animal Nutrition":
        return Bone
      case "Aviation":
        return Plane
      case "Banking":
        return Bank
      case "Beauty and Cosmetics":
        return Sparkles
      case "Bioindustrial":
        return Atom
      case "Capital Market":
        return LineChart
      case "Construction":
        return HardHat
      case "E-Commerce":
        return ShoppingCart
      case "Electricity & Energy":
        return Zap
      case "Export Finance Guarantee":
        return ShieldCheck
      case "Export Credit":
        return CreditCard
      case "Food and Beverage":
        return Utensils
      case "Forestry":
      case "Lumber/Timber":
        return TreePine
      case "Health Care":
        return HeartPulse
      case "Government Contract / Procurement":
        return ScrollText
      case "Hotel and Hospitality":
        return Hotel
      case "Leasing":
        return Car
      case "Logistics":
        return Truck
      case "Manufacturing and Processing":
        return Factory
      case "Meat and Poultry":
        return Drumstick
      case "Medical and Nursing":
        return Stethoscope
      case "Mining":
        return Pickaxe
      case "Municipalities":
        return City
      case "Staffing / Temp Agencies":
        return Users
      case "Transportation":
        return Train
      case "Telecommunications":
        return Phone
      case "Water and Sewage":
        return Droplet
      case "Wholesale / Distribution":
        return Package
      default:
        return Building
    }
  }

  // Helper function to get icon for trade/funding solutions
  const getTradeFundingIcon = (solution: string) => {
    switch (solution) {
      case "Account Receivable Finance":
        return Receipt
      case "Access to Working Capital":
        return Wallet
      case "Business Line of Credit":
        return CreditCard
      case "Credit Solution":
        return BadgeCheck
      case "Country Risk Management":
        return Shield
      case "Export Finance Guarantee":
        return ShieldCheck
      case "Export Credit Insurance":
        return FileText
      case "Letter of Credit":
        return FileCheck
      case "Minority-Owned Business Finance":
        return Users
      case "Invoice Finance":
        return FileInvoice
      case "Payment Solution":
        return CreditCard
      case "Project Finance":
        return HardHat
      case "Purchase Order Finance":
        return ClipboardList
      case "Remittance and Cross-Border Payment":
        return Send
      case "Climate and Renewable Energy":
        return Leaf
      case "Import/Export Bank Loans":
        return Bank
      default:
        return Briefcase
    }
  }

  // Helper function to get icon for farm loans
  const getFarmLoanIcon = (loan: string) => {
    switch (loan) {
      case "Lumber/Timber":
        return TreePine
      case "Livestock":
        return Cow
      case "Minority Farmers":
        return Users
      case "Young, Beginning, and Small Farmers":
        return Seed
      case "Farm Equipment/Lease":
        return Tractor
      case "Fish Farms":
        return Fish
      case "Horticulture":
        return Flower
      default:
        return Leaf
    }
  }

  // Helper function to get icon for SBA programs
  const getSBAProgramIcon = (program: string) => {
    switch (program) {
      case "SBA 7A":
        return FileText
      case "SBA Express":
        return Rocket
      case "SBA Export Express":
        return Plane
      case "Export Working Capital":
        return Wallet
      case "International Trade":
        return Globe
      case "SBA CAP Lines":
        return LineChart
      default:
        return FileText
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-white to-blue-50 border-b border-blue-100 shadow-md backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <img
              src="/images/horizon-logo.png"
              alt="Horizon Trading & Investments LLC"
              className="h-14 w-auto transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {/* About Us Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                }
                setActiveDropdown("about")
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setActiveDropdown(null)
                }, 150) // 150ms delay
              }}
            >
              <button className="flex items-center space-x-1 px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200">
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === "about" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "about" && (
                <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="bg-slate-800 px-6 py-4">
                    <h3 className="text-lg font-semibold text-white">About Us</h3>
                    <p className="text-slate-300 text-sm">Learn more about our company</p>
                  </div>
                  <div className="p-4">
                    {aboutUsItems.map((item) => {
                      const IconComponent = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-center space-x-3 p-4 hover:bg-slate-50 rounded-lg transition-colors group"
                        >
                          <IconComponent className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                          <div className="flex-1">
                            <div className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                              {item.title}
                            </div>
                            <div className="text-sm text-slate-500">{item.description}</div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Our Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                }
                setActiveDropdown("services")
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setActiveDropdown(null)
                }, 150) // 150ms delay
              }}
            >
              <button className="flex items-center space-x-1 px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200">
                <span>Our Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === "services" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "services" && (
                <div className="absolute top-full left-0 mt-2 w-[700px] bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="bg-slate-800 px-6 py-4">
                    <h3 className="text-lg font-semibold text-white">Our Services</h3>
                    <p className="text-slate-300 text-sm">Comprehensive financial solutions</p>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-1 max-h-80 overflow-y-auto custom-scrollbar">
                      {services.map((service) => {
                        const IconComponent = getServiceIcon(service)
                        return (
                          <Link
                            key={service}
                            href={`/services/${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                            className="flex items-center space-x-2 p-3 hover:bg-slate-50 rounded-lg text-sm text-slate-700 hover:text-blue-600 transition-colors group"
                          >
                            <IconComponent className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                            <span className="flex-1">{service}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Who we serve Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                }
                setActiveDropdown("industries")
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setActiveDropdown(null)
                }, 150) // 150ms delay
              }}
            >
              <button className="flex items-center space-x-1 px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200">
                <span>Who we serve</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === "industries" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "industries" && (
                <div className="absolute top-full left-0 mt-2 w-[700px] bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="bg-slate-800 px-6 py-4">
                    <h3 className="text-lg font-semibold text-white">Industries We Serve</h3>
                    <p className="text-slate-300 text-sm">30+ industries worldwide</p>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-1 max-h-80 overflow-y-auto custom-scrollbar">
                      {industries.map((industry) => {
                        const IconComponent = getIndustryIcon(industry)
                        return (
                          <Link
                            key={industry}
                            href={`/industries/${industry.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                            className="flex items-center space-x-2 p-3 hover:bg-slate-50 rounded-lg text-sm text-slate-700 hover:text-blue-600 transition-colors group"
                          >
                            <IconComponent className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                            <span className="flex-1">{industry}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trade/Funding Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                }
                setActiveDropdown("funding")
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setActiveDropdown(null)
                }, 150) // 150ms delay
              }}
            >
              <button className="flex items-center space-x-1 px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200">
                <span>Trade/Funding</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === "funding" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "funding" && (
                <div className="absolute top-full left-0 mt-2 w-[800px] bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="bg-slate-800 px-6 py-4">
                    <h3 className="text-lg font-semibold text-white">Trade/Funding Solutions</h3>
                    <p className="text-slate-300 text-sm">Comprehensive funding and trade finance</p>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-6 max-h-80 overflow-y-auto custom-scrollbar">
                      <div className="space-y-1">
                        {tradeFundingSolutions.map((solution) => {
                          const IconComponent = getTradeFundingIcon(solution)
                          return (
                            <Link
                              key={solution}
                              href={`/solutions/${solution.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              className="flex items-center space-x-2 p-3 hover:bg-slate-50 rounded-lg text-sm text-slate-700 hover:text-blue-600 transition-colors group"
                            >
                              <IconComponent className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                              <span className="flex-1">{solution}</span>
                            </Link>
                          )
                        })}
                        <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                          <div className="font-semibold text-slate-800 mb-2 flex items-center space-x-2">
                            <Tractor className="flex-shrink-0 h-5 w-5 text-slate-900" />
                            <span>Farm Loans</span>
                          </div>
                          <div className="pl-8 space-y-1">
                            {farmLoans.map((loan) => {
                              const IconComponent = getFarmLoanIcon(loan)
                              return (
                                <Link
                                  key={loan}
                                  href={`/solutions/farm-loans/${loan.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                  className="flex items-center space-x-2 p-2 hover:bg-white rounded-md text-sm text-slate-600 hover:text-blue-600 transition-colors group"
                                >
                                  <IconComponent className="flex-shrink-0 h-4 w-4 text-slate-900 group-hover:text-blue-600 transition-colors" />
                                  <span>{loan}</span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="p-3 bg-slate-50 rounded-lg">
                          <div className="font-semibold text-slate-800 mb-2 flex items-center space-x-2">
                            <Rocket className="flex-shrink-0 h-5 w-5 text-slate-900" />
                            <span>SBA Export Loan Programs</span>
                          </div>
                          <div className="pl-8 space-y-1">
                            {sbaPrograms.map((program) => {
                              const IconComponent = getSBAProgramIcon(program)
                              return (
                                <Link
                                  key={program}
                                  href={`/solutions/sba-programs/${program.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                  className="flex items-center space-x-2 p-2 hover:bg-white rounded-md text-sm text-slate-600 hover:text-blue-600 transition-colors group"
                                >
                                  <IconComponent className="flex-shrink-0 h-4 w-4 text-slate-900 group-hover:text-blue-600 transition-colors" />
                                  <span>{program}</span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                        <Link
                          href="/solutions/technology-finance"
                          className="flex items-center space-x-2 p-3 hover:bg-slate-50 rounded-lg text-sm text-slate-700 hover:text-blue-600 transition-colors group"
                        >
                          <Laptop className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                          <span className="flex-1">Technology Finance</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Investor Relations Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => {
                if (dropdownTimeoutRef.current) {
                  clearTimeout(dropdownTimeoutRef.current)
                }
                setActiveDropdown("investors")
              }}
              onMouseLeave={() => {
                dropdownTimeoutRef.current = setTimeout(() => {
                  setActiveDropdown(null)
                }, 150) // 150ms delay
              }}
            >
              <button className="flex items-center space-x-1 px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200">
                <span>Investor Relations</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === "investors" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "investors" && (
                <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="bg-slate-800 px-6 py-4">
                    <h3 className="text-lg font-semibold text-white">Investor Relations</h3>
                    <p className="text-slate-300 text-sm">Financial information and reports</p>
                  </div>
                  <div className="p-2">
                    {investorRelationsItems.map((item) => {
                      const IconComponent = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-center space-x-3 p-4 hover:bg-slate-50 rounded-lg transition-colors group"
                        >
                          <IconComponent className="flex-shrink-0 h-5 w-5 text-slate-900 group-hover:text-blue-600 transition-colors" />
                          <div className="flex-1">
                            <div className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                              {item.title}
                            </div>
                            <div className="text-sm text-slate-500">{item.description}</div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Corporate and Community */}
            <Link
              href="/corporate"
              className="px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200"
            >
              Community
            </Link>

            {/* Media */}
            <Link
              href="/media"
              className="px-4 py-3 text-slate-700 hover:text-blue-600 font-medium rounded-lg hover:bg-blue-50/50 transition-all duration-200"
            >
              Media
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-blue-50">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="font-bold text-lg text-slate-800">Menu</div>
              </div>

              <nav className="space-y-4">
                <Accordion type="single" collapsible className="w-full">
                  {/* About Us */}
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="font-semibold text-slate-800 hover:no-underline">
                      About Us
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-4 space-y-2">
                        {aboutUsItems.map((item) => {
                          const IconComponent = item.icon
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsOpen(false)} // Close sheet on click
                            >
                              <IconComponent className="h-4 w-4 text-slate-900" />
                              <span>{item.title}</span>
                            </Link>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Our Services */}
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="font-semibold text-slate-800 hover:no-underline">
                      Our Services
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-4 space-y-2">
                        {services.map((service) => {
                          const IconComponent = getServiceIcon(service)
                          return (
                            <Link
                              key={service}
                              href={`/services/${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsOpen(false)} // Close sheet on click
                            >
                              <IconComponent className="h-4 w-4 text-slate-900" />
                              <span>{service}</span>
                            </Link>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Who we serve */}
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="font-semibold text-slate-800 hover:no-underline">
                      Who we serve
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-4 space-y-2">
                        {industries.map((industry) => {
                          const IconComponent = getIndustryIcon(industry)
                          return (
                            <Link
                              key={industry}
                              href={`/industries/${industry.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsOpen(false)} // Close sheet on click
                            >
                              <IconComponent className="h-4 w-4 text-slate-900" />
                              <span>{industry}</span>
                            </Link>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Trade/Funding */}
                  <AccordionItem value="item-4">
                    <AccordionTrigger className="font-semibold text-slate-800 hover:no-underline">
                      Trade/Funding
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-4 space-y-2">
                        {tradeFundingSolutions.map((solution) => {
                          const IconComponent = getTradeFundingIcon(solution)
                          return (
                            <Link
                              key={solution}
                              href={`/solutions/${solution.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsOpen(false)} // Close sheet on click
                            >
                              <IconComponent className="h-4 w-4 text-slate-900" />
                              <span>{solution}</span>
                            </Link>
                          )
                        })}
                        <div className="mt-2">
                          <div className="font-medium text-slate-700 flex items-center space-x-2 py-2">
                            <Tractor className="h-4 w-4 text-slate-900" />
                            <span>Farm Loans</span>
                          </div>
                          <div className="pl-4 space-y-1">
                            {farmLoans.map((loan) => {
                              const IconComponent = getFarmLoanIcon(loan)
                              return (
                                <Link
                                  key={loan}
                                  href={`/solutions/farm-loans/${loan.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                  className="flex items-center space-x-2 py-1 text-slate-600 hover:text-blue-600 transition-colors"
                                  onClick={() => setIsOpen(false)} // Close sheet on click
                                >
                                  <IconComponent className="h-3 w-3 text-slate-900" />
                                  <span>{loan}</span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                        <div className="mt-2">
                          <div className="font-medium text-slate-700 flex items-center space-x-2 py-2">
                            <Rocket className="h-4 w-4 text-slate-900" />
                            <span>SBA Export Loan Programs</span>
                          </div>
                          <div className="pl-4 space-y-1">
                            {sbaPrograms.map((program) => {
                              const IconComponent = getSBAProgramIcon(program)
                              return (
                                <Link
                                  key={program}
                                  href={`/solutions/sba-programs/${program.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                  className="flex items-center space-x-2 py-1 text-slate-600 hover:text-blue-600 transition-colors"
                                  onClick={() => setIsOpen(false)} // Close sheet on click
                                >
                                  <IconComponent className="h-3 w-3 text-slate-900" />
                                  <span>{program}</span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                        <Link
                          href="/solutions/technology-finance"
                          className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                          onClick={() => setIsOpen(false)} // Close sheet on click
                        >
                          <Laptop className="h-4 w-4 text-slate-900" />
                          <span>Technology Finance</span>
                        </Link>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Investor Relations */}
                  <AccordionItem value="item-5">
                    <AccordionTrigger className="font-semibold text-slate-800 hover:no-underline">
                      Investor Relations
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-4 space-y-2">
                        {investorRelationsItems.map((item) => {
                          const IconComponent = item.icon
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              className="flex items-center space-x-2 py-2 text-slate-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsOpen(false)} // Close sheet on click
                            >
                              <IconComponent className="h-4 w-4 text-slate-900" />
                              <span>{item.title}</span>
                            </Link>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                {/* Corporate and Community (direct link) */}
                <Link
                  href="/corporate"
                  className="block py-2 font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                  onClick={() => setIsOpen(false)} // Close sheet on click
                >
                  Community
                </Link>

                {/* Media (direct link) */}
                <Link
                  href="/media"
                  className="block py-2 font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                  onClick={() => setIsOpen(false)} // Close sheet on click
                >
                  Media
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          <Button className="hidden lg:flex bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}

"use client"

import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { ContactSection } from "@/components/contact-section" // Import the new component

// Dummy data for industries (expanded for content generation)
const allIndustriesData = {
  agriculture: {
    title: "Agriculture",
    description:
      "Specialized financial solutions for the agricultural sector, supporting sustainable growth and food security.",
    heroImage: "/images/rural.png",
    content: [
      {
        heading: "Cultivating Financial Stability",
        text: "Horizon Trading and Investments understands the unique cycles and challenges of the agriculture industry. We provide tailored financing for farmers, producers, and agribusinesses to manage operations, invest in technology, and expand market reach.",
        image: "/images/rural.png",
      },
      {
        heading: "From Farm to Global Markets",
        text: "Our solutions include working capital, equipment finance, and trade finance for agricultural commodities. We help clients navigate market volatility and ensure efficient supply chains.",
        image: "/images/gtf.png",
      },
    ],
    relatedIndustries: ["Food and Beverage", "Forestry", "Animal Nutrition"],
  },
  "animal-nutrition": {
    title: "Animal Nutrition",
    description:
      "Financial services for businesses in the animal nutrition sector, from feed production to distribution.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Nourishing Growth in Animal Nutrition",
        text: "We offer specialized financial solutions for companies involved in animal nutrition, including feed manufacturers, ingredient suppliers, and distributors. Our support helps optimize production, manage inventory, and expand market presence.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Supporting a Vital Industry",
        text: "From raw material procurement to finished product distribution, we provide working capital, equipment finance, and trade finance to ensure the smooth operation and growth of businesses in this essential sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Agriculture", "Food and Beverage", "Manufacturing and Processing"],
  },
  aviation: {
    title: "Aviation",
    description:
      "Comprehensive financing for the aviation industry, including aircraft acquisition, leasing, and infrastructure.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Soaring with Aviation Finance",
        text: "Horizon Trading and Investments provides robust financial solutions for the global aviation sector. We support airlines, aircraft lessors, manufacturers, and airport operators with capital for fleet expansion, MRO facilities, and infrastructure development.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for the Skies",
        text: "Our aviation finance offerings include aircraft acquisition loans, operating leases, and structured finance solutions. We understand the capital-intensive nature and regulatory complexities of the industry, offering flexible and competitive terms.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Transportation", "Logistics", "Technology"],
  },
  banking: {
    title: "Banking",
    description: "Strategic financial partnerships and solutions for banks and financial institutions.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering Financial Institutions",
        text: "Horizon Trading and Investments collaborates with banks and financial institutions to provide specialized funding, risk management, and advisory services. We help our banking partners enhance their capabilities and serve their clients more effectively.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Solutions for a Dynamic Financial Landscape",
        text: "Our services include syndicated loans, interbank lending, trade finance facilities, and capital markets access. We support banks in optimizing their balance sheets, managing liquidity, and expanding their product offerings.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Capital Market", "Insurance", "Telecommunications"],
  },
  "beauty-and-cosmetics": {
    title: "Beauty and Cosmetics",
    description:
      "Financial solutions for businesses in the beauty and cosmetics industry, from manufacturing to retail.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Enhancing Growth in Beauty",
        text: "We offer tailored financial solutions for companies across the beauty and cosmetics value chain, including manufacturers, brands, distributors, and retailers. Our support helps businesses innovate, scale production, and expand their market presence.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Concept to Consumer",
        text: "Our services include working capital, inventory finance, and trade finance for international sourcing and distribution. We understand the fast-paced nature and consumer trends of the beauty industry, providing agile financial support.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["E-Commerce", "Manufacturing and Processing", "Wholesale / Distribution"],
  },
  bioindustrial: {
    title: "Bioindustrial",
    description: "Financing for bioindustrial companies, supporting sustainable innovation and production.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Sustainable Innovation",
        text: "Horizon Trading and Investments provides specialized financing for the bioindustrial sector, supporting companies that leverage biological resources for industrial products, energy, and materials. We are committed to fostering sustainable and circular economies.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Fueling the Bio-Economy",
        text: "Our solutions include project finance for biorefineries, R&D funding, and working capital for bio-based product manufacturing. We help bioindustrial companies scale their operations and bring innovative solutions to market.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Energy", "Manufacturing and Processing", "Agriculture"],
  },
  "capital-market": {
    title: "Capital Market",
    description: "Access to capital markets for corporations and institutions, including debt and equity financing.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Navigating Global Capital Markets",
        text: "Horizon Trading and Investments provides comprehensive capital market solutions for corporations, governments, and institutions seeking to raise capital or manage their investment portfolios. We offer expertise in both debt and equity markets.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Access to Funding",
        text: "Our services include bond issuance, equity offerings, private placements, and structured finance. We help clients optimize their capital structure, access diverse investor bases, and achieve their strategic financial objectives.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Banking", "Institutional Finance", "Investment Management"],
  },
  construction: {
    title: "Construction",
    description: "Financial solutions for construction companies, supporting projects from inception to completion.",
    heroImage: "/images/infrastructure.png",
    content: [
      {
        heading: "Building Success in Construction",
        text: "We offer robust financial solutions tailored for the construction industry, including general contractors, subcontractors, and developers. Our support helps manage project cash flow, acquire equipment, and secure bonding.",
        image: "/images/infrastructure.png",
      },
      {
        heading: "Foundations for Growth",
        text: "From commercial buildings to residential developments and infrastructure projects, we provide construction loans, equipment finance, and working capital solutions to ensure your projects are completed efficiently and profitably.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Project Finance", "Real Estate", "Manufacturing and Processing"],
  },
  "e-commerce": {
    title: "E-Commerce",
    description: "Specialized financial solutions for online businesses, optimizing cash flow and scaling operations.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Accelerating Online Business Growth",
        text: "The e-commerce landscape demands agile financial solutions. Horizon Trading and Investments provides tailored financing for online retailers, marketplaces, and digital service providers to manage inventory, marketing, and rapid scaling.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Solutions for Digital Commerce",
        text: "Our e-commerce finance offerings include revenue-based financing, inventory loans, and payment gateway integration support. We help digital businesses optimize their cash cycles and capitalize on market opportunities.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Technology", "Wholesale / Distribution", "Logistics"],
  },
  "electricity-energy": {
    title: "Electricity & Energy",
    description: "Financing for energy projects, including renewable energy, power generation, and distribution.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Powering the Future of Energy",
        text: "Horizon Trading and Investments is a key financial partner for the electricity and energy sector. We provide funding for power generation plants, renewable energy projects (solar, wind, hydro), and energy infrastructure development.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Sustainable Energy Solutions",
        text: "Our expertise spans across traditional and clean energy projects, offering project finance, corporate lending, and advisory services. We support the transition to a sustainable energy future and ensure reliable power supply.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Mining", "Transportation", "Bioindustrial"],
  },
  "export-finance-guarantee": {
    title: "Export Finance Guarantee",
    description: "Guarantees for export financing, reducing risk for exporters and their lenders.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Securing Your Export Ventures",
        text: "Horizon Trading and Investments provides export finance guarantees to mitigate risks for exporters and their financial institutions. These guarantees facilitate access to working capital and project financing for international sales.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Confidence in Global Trade",
        text: "Our guarantees cover various political and commercial risks associated with international trade, enabling businesses to expand into new markets with greater confidence and security.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Trade Finance", "Import/Export Finance", "Banking"],
  },
  "export-credit": {
    title: "Export Credit",
    description: "Credit facilities and insurance to support export sales and mitigate payment risks.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Boosting Your Export Capabilities",
        text: "We offer comprehensive export credit solutions, including direct lending, loan guarantees, and export credit insurance. These tools help exporters offer competitive payment terms to international buyers while protecting against non-payment risks.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Facilitating Cross-Border Transactions",
        text: "Our export credit services are designed to support businesses of all sizes in expanding their global footprint, ensuring smooth and secure international trade operations.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Trade Finance", "Import/Export Finance", "Insurance"],
  },
  "food-and-beverage": {
    title: "Food and Beverage",
    description: "Financial solutions for the food and beverage industry, from production to distribution and retail.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Sustaining the Food & Beverage Sector",
        text: "Horizon Trading and Investments provides tailored financial solutions for the diverse food and beverage industry. We support producers, processors, distributors, and retailers in managing supply chains, investing in facilities, and expanding brands.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Farm to Table Finance",
        text: "Our services include working capital, equipment finance for processing and packaging, and trade finance for international ingredient sourcing and product export. We understand the unique challenges of perishability, seasonality, and consumer trends.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Agriculture", "Manufacturing and Processing", "Wholesale / Distribution"],
  },
  forestry: {
    title: "Forestry",
    description: "Financing for forestry operations, timber production, and sustainable forest management.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Sustainable Forestry",
        text: "We offer specialized financial solutions for the forestry industry, supporting sustainable timber production, forest management, and wood product manufacturing. Our commitment extends to environmentally responsible practices.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Timber to Trade",
        text: "Our services include land acquisition finance, equipment loans for logging and processing, and trade finance for international timber and wood product sales. We help businesses in this vital sector grow responsibly.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Agriculture", "Manufacturing and Processing", "Lumber/Timber"],
  },
  "health-care": {
    title: "Health Care",
    description: "Financial solutions for healthcare providers, facilities, and medical technology companies.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Supporting the Health of Communities",
        text: "Horizon Trading and Investments provides comprehensive financial solutions for the healthcare industry. We support hospitals, clinics, medical practices, and pharmaceutical and medical device companies with capital for expansion, equipment, and R&D.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for a Critical Sector",
        text: "Our healthcare finance offerings include real estate loans for facilities, equipment leasing for medical technology, and working capital solutions. We understand the regulatory environment and capital needs of this essential industry.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Medical and Nursing", "Technology", "Insurance"],
  },
  "government-contract-procurement": {
    title: "Government Contract / Procurement",
    description: "Financing and advisory for businesses securing and fulfilling government contracts.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Funding for Public Sector Success",
        text: "We offer specialized financial solutions for businesses that engage in government contracts and procurement. Our services help bridge the funding gap between contract award and payment, ensuring smooth project execution.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Navigating Public Sector Opportunities",
        text: "Our solutions include contract financing, invoice factoring, and performance bond support. We understand the unique requirements and payment cycles of government agencies, providing reliable capital for your public sector ventures.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Municipalities", "Construction", "Logistics"],
  },
  "hotel-and-hospitality": {
    title: "Hotel and Hospitality",
    description: "Financial solutions for hotels, resorts, and other hospitality businesses.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Guest Experiences",
        text: "Horizon Trading and Investments provides tailored financial solutions for the hotel and hospitality industry. We support hotel owners, developers, and operators with capital for property acquisition, renovation, and operational needs.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Building a Welcoming Future",
        text: "Our hospitality finance offerings include real estate loans, equipment finance for amenities, and working capital solutions. We understand the cyclical nature and operational demands of this service-oriented sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Real Estate", "Construction", "Food and Beverage"],
  },
  leasing: {
    title: "Leasing",
    description: "Flexible leasing solutions for equipment, vehicles, and other assets for businesses.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Flexible Asset Acquisition",
        text: "We offer comprehensive leasing solutions that provide businesses with access to essential equipment and assets without the burden of outright purchase. Leasing can improve cash flow, offer tax advantages, and provide flexibility.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored Leasing Programs",
        text: "Our leasing options cover a wide range of assets, from heavy machinery and vehicles to IT equipment and specialized tools. We work with clients to structure lease agreements that align with their operational and financial objectives.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Equipment Finance", "Transportation", "Manufacturing and Processing"],
  },
  logistics: {
    title: "Logistics",
    description:
      "Financial solutions for logistics and supply chain companies, optimizing operations and infrastructure.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Streamlining Global Supply Chains",
        text: "Horizon Trading and Investments provides specialized financial solutions for the logistics and transportation industry. We support freight forwarders, warehousing companies, and shipping lines with capital for fleet expansion, technology upgrades, and infrastructure development.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Driving Efficiency in Movement",
        text: "Our logistics finance offerings include equipment finance for trucks and cargo, working capital for operational needs, and trade finance for international freight. We help businesses optimize their supply chain efficiency and global reach.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Transportation", "Wholesale / Distribution", "E-Commerce"],
  },
  "lumber-timber": {
    title: "Lumber/Timber",
    description:
      "Financing for the lumber and timber industry, from sustainable harvesting to processing and distribution.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Supporting the Timber Industry",
        text: "We offer specialized financial solutions for businesses in the lumber and timber sector, including logging companies, sawmills, and wood product manufacturers. Our support extends to sustainable harvesting practices and efficient processing.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Forest to Market",
        text: "Our services include land acquisition finance, equipment loans for logging and processing, and trade finance for international timber and wood product sales. We help businesses in this vital sector grow responsibly.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Forestry", "Construction", "Manufacturing and Processing"],
  },
  "manufacturing-and-processing": {
    title: "Manufacturing and Processing",
    description:
      "Financial solutions for manufacturing and processing companies, supporting production, innovation, and expansion.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Fueling Industrial Production",
        text: "Horizon Trading and Investments provides comprehensive financial solutions for the manufacturing and processing industry. We support businesses in optimizing production lines, investing in automation, and expanding their operational capacity.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Raw Materials to Finished Goods",
        text: "Our services include working capital, equipment finance for machinery, and project finance for new facilities. We understand the capital-intensive nature and technological demands of modern manufacturing.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Technology", "Equipment Finance", "Supply Chain Finance"],
  },
  "meat-and-poultry": {
    title: "Meat and Poultry",
    description: "Financial solutions for the meat and poultry industry, from farming to processing and distribution.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Supporting the Protein Supply Chain",
        text: "We offer specialized financial solutions for businesses in the meat and poultry industry, including farms, processing plants, and distributors. Our support helps manage livestock, optimize processing, and ensure efficient distribution.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Farm to Consumer",
        text: "Our services include working capital for inventory, equipment finance for processing machinery, and trade finance for international meat and poultry exports. We understand the unique challenges of this vital food sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Agriculture", "Food and Beverage", "Wholesale / Distribution"],
  },
  "medical-and-nursing": {
    title: "Medical and Nursing",
    description: "Financial solutions for medical practices, nursing facilities, and healthcare professionals.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Caring for Healthcare Businesses",
        text: "Horizon Trading and Investments provides tailored financial solutions for medical and nursing professionals and facilities. We support practices, clinics, and nursing homes with capital for expansion, equipment, and operational needs.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Empowering Patient Care",
        text: "Our services include real estate loans for facilities, equipment leasing for medical devices, and working capital solutions. We understand the regulatory environment and the importance of quality patient care in this sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Health Care", "Insurance", "Technology"],
  },
  mining: {
    title: "Mining",
    description: "Financing for mining operations, resource extraction, and mineral processing projects.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Unearthing Financial Opportunities",
        text: "Horizon Trading and Investments offers robust financial solutions for the global mining industry. We support mining companies with capital for exploration, development, extraction, and processing of various minerals and resources.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Capital for Resource Development",
        text: "Our mining finance offerings include project finance for new mines, equipment finance for heavy machinery, and working capital solutions. We understand the capital-intensive nature and market dynamics of the mining sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Energy", "Construction", "Logistics"],
  },
  municipalities: {
    title: "Municipalities",
    description: "Financial solutions for local and regional governments, supporting public projects and services.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Community Development",
        text: "Horizon Trading and Investments supports municipalities and local governments with funding for essential public projects, infrastructure upgrades, and community services. We help cities and towns access capital for sustainable growth and improved quality of life.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Public Sector Needs",
        text: "Our municipal finance solutions include bond issuance, public-private partnerships, and specialized credit facilities. We work to ensure efficient and cost-effective financing for projects that benefit citizens.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Government Contract / Procurement", "Construction", "Public Private Partnership (PPP)"],
  },
  "staffing-temp-agencies": {
    title: "Staffing / Temp Agencies",
    description: "Financial solutions for staffing and temporary employment agencies, managing payroll and growth.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering the Workforce Industry",
        text: "We offer specialized financial solutions for staffing and temporary employment agencies. Our services help manage payroll funding, bridge cash flow gaps, and support growth as you place talent across various industries.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Flexible Funding for Human Capital",
        text: "Our solutions include invoice factoring, lines of credit, and working capital loans tailored to the unique operational model of staffing agencies. We help you maintain liquidity and expand your client base.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Human Resources", "Professional Services", "Technology"],
  },
  transportation: {
    title: "Transportation",
    description: "Financial solutions for transportation companies, including fleet acquisition and infrastructure.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Moving Businesses Forward",
        text: "Horizon Trading and Investments provides comprehensive financial solutions for the transportation industry. We support trucking companies, rail operators, shipping lines, and public transit authorities with capital for fleet acquisition, infrastructure development, and technology upgrades.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Driving Efficiency in Logistics",
        text: "Our transportation finance offerings include equipment loans for vehicles, project finance for terminals and depots, and working capital solutions. We understand the critical role of efficient transportation in the global economy.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Logistics", "Aviation", "Maritime"],
  },
  telecommunications: {
    title: "Telecommunications",
    description: "Financing for telecom companies, supporting network expansion and technological advancements.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Connecting the World Through Finance",
        text: "Horizon Trading and Investments offers specialized financial solutions for the telecommunications industry. We support telecom operators, infrastructure providers, and technology companies with capital for network expansion, 5G deployment, and digital transformation initiatives.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Fueling Digital Connectivity",
        text: "Our telecom finance offerings include project finance for network build-outs, equipment leasing for hardware, and corporate lending. We understand the rapid technological changes and capital demands of this essential industry.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Technology", "Infrastructure", "E-Commerce"],
  },
  "water-and-sewage": {
    title: "Water and Sewage",
    description: "Financing for water and sewage infrastructure projects and utility companies.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Essential Utilities",
        text: "Horizon Trading and Investments provides financial solutions for water and sewage infrastructure projects and utility companies. We support the development and maintenance of critical systems that ensure clean water and effective waste management for communities.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Sustainable Water Management",
        text: "Our solutions include project finance for treatment plants, municipal bonds for infrastructure upgrades, and corporate lending for utility operations. We are committed to supporting sustainable water management practices globally.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Municipalities", "Construction", "Energy"],
  },
  "wholesale-distribution": {
    title: "Wholesale / Distribution",
    description:
      "Financial solutions for wholesale and distribution businesses, optimizing inventory and supply chains.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Streamlining the Supply Chain",
        text: "Horizon Trading and Investments offers tailored financial solutions for wholesale and distribution businesses. We support companies in managing large inventories, optimizing logistics, and expanding their distribution networks.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Efficient Capital for Inventory Flow",
        text: "Our services include working capital loans, inventory finance, and supply chain finance. We understand the importance of efficient inventory turnover and robust distribution channels for success in this industry.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedIndustries: ["Logistics", "Manufacturing and Processing", "E-Commerce"],
  },
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const industry = allIndustriesData[params.slug as keyof typeof allIndustriesData]
  const pathname = usePathname()

  if (!industry) {
    // Fallback to developing page if industry not found
    return <DevelopingPage />
  }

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
      {/* Hero Section */}
      <section className="relative h-[calc(60vh)] overflow-hidden flex items-center justify-center text-center">
        <Image
          src={industry.heroImage || "/placeholder.svg?height=800&width=1600"}
          alt={industry.title}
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
            {industry.title} Industry
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            {industry.description}
          </motion.p>
        </motion.div>
      </section>
      {/* Content Sections */}
      {industry.content.map((block, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <motion.div
            className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={itemVariants} className={index % 2 === 0 ? "order-1" : "order-2"}>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">{block.heading}</h2>
              <p className="text-lg text-slate-600">{block.text}</p>
            </motion.div>
            <motion.div variants={itemVariants} className={index % 2 === 0 ? "order-2" : "order-1"}>
              <Image
                src={block.image || "/placeholder.svg"}
                alt={block.heading}
                width={600}
                height={400}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
          </motion.div>
        </section>
      ))}
      {/* Related Industries Section */}
      {industry.relatedIndustries && industry.relatedIndustries.length > 0 && (
        <section className="py-20 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Related Industries</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Explore other industries where our expertise can benefit your business.
              </p>
            </div>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {industry.relatedIndustries.map((relatedIndustry, index) => {
                const relatedSlug = relatedIndustry.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                const relatedIndustryData = allIndustriesData[relatedSlug as keyof typeof allIndustriesData]
                if (!relatedIndustryData) return null // Skip if related industry data is not found

                return (
                  <motion.div key={index} variants={cardVariants}>
                    <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                      <Image
                        src={relatedIndustryData.heroImage || "/placeholder.svg?height=400&width=600"}
                        alt={relatedIndustryData.title}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                        <CardTitle className="text-white text-2xl mb-2">{relatedIndustryData.title}</CardTitle>
                        <CardDescription className="text-slate-200 mb-4">
                          {relatedIndustryData.description.substring(0, 80)}...
                        </CardDescription>
                        <Link href={`/industries/${relatedSlug}`}>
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
      )}
      <ContactSection /> {/* Added ContactSection */}
      <Footer />
    </div>
  )
}

// Import DevelopingPage for fallback
import DevelopingPage from "@/app/developing/page"

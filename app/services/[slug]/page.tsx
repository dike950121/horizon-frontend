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

// Dummy data for services (expanded for content generation)
const allServicesData = {
  "agricultural-agribusinesses": {
    title: "Agricultural & Agribusinesses Finance",
    description:
      "Specialized financing solutions for agricultural operations and agribusiness ventures, supporting growth from farm to market.",
    heroImage: "/images/rural.png",
    content: [
      {
        heading: "Cultivating Growth in Agriculture",
        text: "Horizon Trading and Investments provides tailored financial solutions designed to meet the unique needs of the agricultural sector. From crop production to livestock farming, and from food processing to distribution, our expertise helps agribusinesses thrive in a dynamic global market.",
        image: "/images/rural.png",
      },
      {
        heading: "Comprehensive Support for Agribusiness",
        text: "Our services include working capital loans, equipment financing for modern farm machinery, and trade finance solutions for international agricultural commodity trading. We understand the seasonal nature and specific risks of agriculture, offering flexible terms and expert guidance.",
        image: "/images/gtf.png",
      },
    ],
    relatedServices: ["Trade Finance", "Equipment Finance", "Supply Chain Finance"],
  },
  "agricultural-cooperatives": {
    title: "Agricultural Cooperatives Finance",
    description:
      "Tailored financial services for agricultural cooperatives, empowering collective growth and market stability.",
    heroImage: "/images/rural.png",
    content: [
      {
        heading: "Empowering Cooperative Success",
        text: "We offer financial solutions specifically designed for agricultural cooperatives, helping them manage cash flow, invest in infrastructure, and expand their operations. Our support strengthens the collective power of farmers and producers.",
        image: "/images/rural.png",
      },
      {
        heading: "Solutions for Collective Impact",
        text: "From seasonal financing to long-term investment in processing facilities, we provide the capital and expertise cooperatives need to enhance efficiency, improve market access, and deliver greater value to their members.",
        image: "/images/finance.png",
      },
    ],
    relatedServices: ["Commercial Lending", "Project Finance", "Cash Management"],
  },
  "asset-management": {
    title: "Asset Management",
    description:
      "Professional management of investment portfolios and financial assets for optimal returns and risk mitigation.",
    heroImage: "/images/investment.png",
    content: [
      {
        heading: "Strategic Asset Growth",
        text: "Our asset management services are designed to help clients achieve their financial objectives through disciplined investment strategies. We focus on long-term value creation, diversification, and active risk management across various asset classes.",
        image: "/images/investment.png",
      },
      {
        heading: "Tailored Portfolio Solutions",
        text: "Whether you are an institutional investor or a high-net-worth individual, we craft customized portfolios that align with your risk tolerance, liquidity needs, and return expectations. Our expert team leverages deep market insights to navigate complex financial landscapes.",
        image: "/images/infrastructure.png",
      },
    ],
    relatedServices: ["Investment Management", "Wealth Management", "Institutional Investment"],
  },
  "cash-management": {
    title: "Cash Management",
    description:
      "Efficient solutions for optimizing cash flow, liquidity, and working capital for businesses of all sizes.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Optimizing Your Liquidity",
        text: "Effective cash management is crucial for business stability and growth. Horizon Trading and Investments offers a suite of solutions to help you streamline your cash flow, manage payables and receivables, and optimize your working capital.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Streamlined Financial Operations",
        text: "Our services include treasury management, payment processing, and liquidity solutions designed to enhance efficiency and reduce operational costs. We provide the tools and expertise to ensure your funds are always working for you.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Commercial Lending", "Supply Chain Finance", "Foreign Exchange"],
  },
  "construction-finance": {
    title: "Construction Finance",
    description:
      "Flexible financing options for construction projects, from residential developments to large-scale infrastructure.",
    heroImage: "/images/infrastructure.png",
    content: [
      {
        heading: "Building the Future, Together",
        text: "Horizon Trading and Investments provides robust financial solutions for the construction industry. We support developers, contractors, and real estate investors with capital for land acquisition, project development, and equipment procurement.",
        image: "/images/infrastructure.png",
      },
      {
        heading: "Tailored for Every Phase",
        text: "Our construction finance offerings include project loans, bridge financing, and specialized credit facilities. We understand the complexities of construction cycles and offer flexible terms to ensure your projects stay on track and within budget.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Project Finance", "Commercial Lending", "Equipment Finance"],
  },
  "consumer-lending": {
    title: "Consumer Lending",
    description: "Personalized lending solutions for individuals, supporting various financial needs and goals.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering Individual Financial Journeys",
        text: "While our primary focus is on business and institutional finance, Horizon Trading and Investments also offers select consumer lending products designed to support individual financial needs. These are typically offered in partnership with our corporate clients.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Flexible Solutions for Personal Goals",
        text: "Our consumer lending solutions aim to provide accessible and flexible financing for various personal goals, from home improvements to educational expenses, ensuring responsible and sustainable financial growth.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Wealth Management", "Insurance", "Retirement Risk & Management"],
  },
  "commercial-lending": {
    title: "Commercial Lending",
    description:
      "Business loans and credit facilities for commercial enterprises, fueling growth and operational needs.",
    heroImage: "/images/finance.png",
    content: [
      {
        heading: "Fueling Business Expansion",
        text: "Horizon Trading and Investments offers a wide range of commercial lending products to support businesses at every stage of their growth. From small and medium-sized enterprises to large corporations, we provide capital for expansion, working capital, and strategic initiatives.",
        image: "/images/finance.png",
      },
      {
        heading: "Customized Credit Solutions",
        text: "Our commercial lending solutions include term loans, lines of credit, and asset-backed financing. We work closely with clients to understand their financial structure and operational needs, delivering flexible and competitive financing options.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Project Finance", "Equipment Finance", "Supply Chain Finance"],
  },
  "e-commerce": {
    title: "E-Commerce Finance",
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
    relatedServices: ["Supply Chain Finance", "Cash Management", "Trade Finance"],
  },
  "equipment-finance": {
    title: "Equipment Finance",
    description: "Financing solutions for machinery, equipment, and technology purchases across various industries.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Your Operational Efficiency",
        text: "Acquiring essential equipment is vital for business operations and expansion. Horizon Trading and Investments offers flexible equipment financing solutions, enabling businesses to acquire new or used machinery, technology, and vehicles without significant upfront capital.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Diverse Industries",
        text: "Whether you are in manufacturing, construction, transportation, or healthcare, our equipment finance options are designed to meet your specific needs. We provide competitive rates and streamlined processes to help you upgrade your assets efficiently.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Commercial Lending", "Project Finance", "Construction Finance"],
  },
  "islamic-finance": {
    title: "Islamic Finance",
    description: "Sharia-compliant financial products and services, adhering to ethical and moral principles.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Ethical and Compliant Financial Solutions",
        text: "Horizon Trading and Investments offers a range of Sharia-compliant financial products and services. Our Islamic finance solutions are structured to adhere to the principles of Islamic law, promoting ethical investment and responsible financial practices.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Partnership for Shared Prosperity",
        text: "We provide Murabaha, Ijarah, Musharakah, and other Islamic finance instruments for trade, project, and asset financing. Our approach emphasizes risk-sharing, transparency, and social responsibility, fostering sustainable economic development.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Trade Finance", "Project Finance", "Investment Management"],
  },
  "foreign-exchange": {
    title: "Foreign Exchange",
    description: "Currency exchange services and foreign exchange risk management for international transactions.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Navigating Global Currency Markets",
        text: "In today's interconnected world, managing foreign exchange risk is critical for businesses engaged in international trade. Horizon Trading and Investments provides comprehensive foreign exchange services to help you mitigate currency volatility and optimize cross-border transactions.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Currency Solutions",
        text: "Our offerings include spot and forward contracts, currency options, and hedging strategies. We provide expert insights and efficient execution to ensure your international payments and receipts are handled securely and cost-effectively.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Trade Finance", "Import/Export Finance", "Cash Management"],
  },
  "import-export-finance": {
    title: "Import/Export Finance",
    description:
      "Financial support for international trade activities, facilitating smooth import and export operations.",
    heroImage: "/images/gtf.png",
    content: [
      {
        heading: "Facilitating Global Trade",
        text: "Horizon Trading and Investments specializes in import/export finance, providing the necessary capital and risk mitigation tools for businesses engaged in international commerce. We help bridge the gap between buyers and sellers across borders.",
        image: "/images/gtf.png",
      },
      {
        heading: "Seamless Cross-Border Transactions",
        text: "Our solutions include letters of credit, documentary collections, export credit insurance, and pre-shipment/post-shipment financing. We ensure your trade transactions are secure, efficient, and compliant with international regulations.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Trade Finance", "Supply Chain Finance", "Foreign Exchange"],
  },
  "institutional-finance": {
    title: "Institutional Finance",
    description:
      "Tailored financial services for large institutions, including corporations, governments, and financial entities.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Strategic Partnerships for Institutions",
        text: "Horizon Trading and Investments offers sophisticated financial solutions for institutional clients. We provide advisory services, capital markets access, and structured finance solutions to meet the complex needs of large corporations, government bodies, and financial institutions.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Driving Institutional Success",
        text: "Our expertise spans across debt and equity financing, mergers and acquisitions advisory, and risk management. We partner with institutions to optimize their capital structure, execute strategic transactions, and achieve their long-term financial objectives.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Investment Management", "Project Finance", "Asset Management"],
  },
  "investment-management": {
    title: "Investment Management",
    description: "Strategic investment solutions and portfolio management services for diverse client needs.",
    heroImage: "/images/investment.png",
    content: [
      {
        heading: "Expertise in Capital Growth",
        text: "Our investment management services are built on a foundation of deep market research, disciplined analysis, and a forward-looking approach. We aim to generate superior risk-adjusted returns for our clients by identifying compelling investment opportunities across various asset classes.",
        image: "/images/investment.png",
      },
      {
        heading: "Customized Strategies for Every Investor",
        text: "Whether you are seeking growth, income, or capital preservation, our team of experienced portfolio managers will develop and execute a strategy tailored to your specific financial goals and risk profile. We cover equities, fixed income, alternative investments, and multi-asset solutions.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Asset Management", "Wealth Management", "Institutional Investment"],
  },
  "institutional-investment": {
    title: "Institutional Investment",
    description:
      "Specialized investment strategies and advisory for institutional clients, optimizing large-scale portfolios.",
    heroImage: "/images/investment.png",
    content: [
      {
        heading: "Sophisticated Solutions for Institutions",
        text: "Horizon Trading and Investments provides comprehensive institutional investment services, catering to pension funds, endowments, foundations, and corporate clients. We offer bespoke strategies designed to meet complex mandates and long-term liabilities.",
        image: "/images/investment.png",
      },
      {
        heading: "Maximizing Returns, Managing Risk",
        text: "Our approach combines rigorous quantitative analysis with qualitative insights to construct diversified portfolios. We focus on optimizing risk-adjusted returns, ensuring compliance, and providing transparent reporting for our institutional partners.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Asset Management", "Investment Management", "Project Finance"],
  },
  insurance: {
    title: "Insurance Solutions",
    description: "Comprehensive insurance products and risk management advisory for businesses and individuals.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Protecting Your Assets and Future",
        text: "Horizon Trading and Investments offers a range of insurance solutions designed to protect your business and personal assets from unforeseen risks. We provide expert advice and access to a wide array of insurance products tailored to your specific needs.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Risk Management",
        text: "Our insurance offerings include commercial property and casualty, liability, trade credit insurance, and specialized coverage for various industries. We help you identify, assess, and mitigate risks to ensure business continuity and financial security.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Trade Finance", "Retirement Risk & Management", "Wealth Management"],
  },
  "maritime-finance": {
    title: "Maritime Finance",
    description: "Specialized financing for shipping, ports, and maritime infrastructure projects globally.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Navigating the Seas of Finance",
        text: "Horizon Trading and Investments provides dedicated maritime finance solutions for the global shipping and port industries. We support shipowners, operators, and port authorities with capital for vessel acquisition, fleet expansion, and infrastructure development.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Solutions for a Dynamic Industry",
        text: "Our expertise covers various maritime assets, including tankers, bulk carriers, container ships, and offshore vessels. We offer structured finance, syndicated loans, and export credit agency-backed financing to facilitate your maritime ventures.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Project Finance", "Trade Finance", "Commercial Lending"],
  },
  "municipal-funding": {
    title: "Municipal Funding",
    description: "Financing solutions for local and regional government projects and public sector initiatives.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Public Infrastructure",
        text: "Horizon Trading and Investments supports municipal and public sector entities with funding for essential infrastructure projects, community development, and public services. We help local governments access capital for sustainable growth.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Public Sector Needs",
        text: "Our municipal funding solutions include bond issuance, public-private partnerships, and specialized credit facilities. We work to ensure efficient and cost-effective financing for projects that benefit communities.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Project Finance", "Public Private Partnership (PPP)", "Institutional Finance"],
  },
  "project-finance": {
    title: "Project Finance",
    description:
      "Long-term financing for large-scale infrastructure and industrial projects, often non-recourse or limited-recourse.",
    heroImage: "/images/infrastructure.png",
    content: [
      {
        heading: "Enabling Ambitious Projects",
        text: "Horizon Trading and Investments is a leading provider of project finance solutions for large-scale infrastructure, energy, and industrial developments worldwide. We structure complex financing arrangements to bring critical projects to fruition.",
        image: "/images/infrastructure.png",
      },
      {
        heading: "Expertise in Complex Deal Structuring",
        text: "Our project finance team specializes in non-recourse and limited-recourse debt, equity, and mezzanine financing. We work with sponsors, developers, and government entities to assess risks, optimize capital structures, and ensure successful project execution.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Construction Finance", "Institutional Finance", "Public Private Partnership (PPP)"],
  },
  "public-private-partnership-ppp": {
    title: "Public Private Partnership (PPP)",
    description:
      "Collaborative financing models between public and private sectors for infrastructure and service delivery.",
    heroImage: "/images/infrastructure.png",
    content: [
      {
        heading: "Synergizing Public and Private Strengths",
        text: "Horizon Trading and Investments facilitates Public Private Partnerships (PPPs) to deliver essential infrastructure and public services more efficiently. We bring together public sector needs with private sector innovation and capital.",
        image: "/images/infrastructure.png",
      },
      {
        heading: "Innovative Funding for Public Good",
        text: "Our expertise in PPPs includes advisory, structuring, and financing for projects ranging from transportation networks to public utilities and social infrastructure. We help create mutually beneficial agreements that drive economic development and improve quality of life.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Project Finance", "Municipal Funding", "Institutional Finance"],
  },
  "purchase-order-finance": {
    title: "Purchase Order Finance",
    description: "Short-term financing for businesses to fulfill large customer orders, covering supplier costs.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Unlocking Your Supply Chain Potential",
        text: "Horizon Trading and Investments offers purchase order finance to help businesses fulfill large customer orders when they lack the immediate capital to pay suppliers. This solution bridges the funding gap, allowing you to take on more business and grow.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Seamless Order Fulfillment",
        text: "Our purchase order financing provides the necessary funds to cover the cost of goods from your suppliers, ensuring timely delivery to your customers. It's an ideal solution for distributors, wholesalers, and manufacturers with confirmed orders.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Supply Chain Finance", "Trade Finance", "Commercial Lending"],
  },
  "retirement-risk-management": {
    title: "Retirement Risk & Management",
    description: "Advisory and solutions for managing retirement plans and mitigating associated financial risks.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Securing Your Future",
        text: "Horizon Trading and Investments provides comprehensive retirement risk and management solutions for both individuals and corporate clients. We help you plan for a secure retirement by identifying and mitigating potential financial risks.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Holistic Retirement Planning",
        text: "Our services include pension fund management, actuarial consulting, and personalized retirement planning strategies. We focus on optimizing investment returns, managing longevity risk, and ensuring compliance with regulatory requirements.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Wealth Management", "Asset Management", "Insurance"],
  },
  "supply-chain-finance": {
    title: "Supply Chain Finance",
    description: "Working capital solutions to optimize supply chain operations, benefiting both buyers and suppliers.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Optimizing Your Global Supply Chain",
        text: "Horizon Trading and Investments offers innovative supply chain finance solutions designed to optimize working capital for both buyers and suppliers. We help improve liquidity, reduce costs, and enhance efficiency across your entire supply chain.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Benefits for Every Link",
        text: "Our solutions include reverse factoring, dynamic discounting, and inventory finance. By providing early payment options for suppliers and extended payment terms for buyers, we create a more resilient and financially healthy supply chain ecosystem.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Trade Finance", "Cash Management", "Purchase Order Finance"],
  },
  "trade-finance": {
    title: "Trade Finance",
    description:
      "Comprehensive trade financing including letters of credit, export finance, and cross-border payments.",
    heroImage: "/images/gtf.png",
    content: [
      {
        heading: "Empowering Global Commerce",
        text: "Horizon Trading and Investments is a leader in providing comprehensive trade finance solutions that facilitate international commerce. We mitigate risks and provide liquidity for businesses engaged in import and export activities worldwide.",
        image: "/images/gtf.png",
      },
      {
        heading: "Seamless International Transactions",
        text: "Our suite of trade finance products includes letters of credit, guarantees, export credit facilities, supply chain finance, and structured trade solutions. We ensure secure and efficient transactions, enabling businesses to expand their global reach with confidence.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Import/Export Finance", "Foreign Exchange", "Supply Chain Finance"],
  },
  "trade-investments-promotions": {
    title: "Trade & Investments Promotions",
    description: "Advisory and support services for promoting international trade and investment opportunities.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Fostering Global Economic Connections",
        text: "Horizon Trading and Investments actively promotes international trade and investment by connecting businesses with opportunities across various markets. We provide advisory services to help clients identify, evaluate, and capitalize on cross-border ventures.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Market Entry and Expansion",
        text: "Our services include market research, partner identification, and investment facilitation. We work with governments, trade organizations, and private enterprises to foster economic growth and create mutually beneficial international partnerships.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Institutional Finance", "Investment Management", "Project Finance"],
  },
  technology: {
    title: "Technology Finance",
    description:
      "Financing solutions for technology companies and tech-driven projects, supporting innovation and growth.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Fueling Innovation in Tech",
        text: "Horizon Trading and Investments provides specialized financing for the rapidly evolving technology sector. We support startups, scale-ups, and established tech companies with capital for R&D, product development, market expansion, and M&A.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Solutions for the Digital Frontier",
        text: "Our technology finance offerings include venture debt, growth capital, equipment leasing for IT infrastructure, and intellectual property-backed loans. We understand the unique valuation and growth dynamics of tech businesses.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Commercial Lending", "Equipment Finance", "Investment Management"],
  },
  "wealth-management": {
    title: "Wealth Management",
    description:
      "Comprehensive wealth planning and management for high-net-worth clients, preserving and growing assets.",
    heroImage: "/images/investment.png",
    content: [
      {
        heading: "Preserving and Growing Your Legacy",
        text: "Horizon Trading and Investments offers bespoke wealth management services for high-net-worth individuals, families, and foundations. Our holistic approach integrates financial planning, investment management, and estate planning to achieve your long-term financial aspirations.",
        image: "/images/investment.png",
      },
      {
        heading: "Personalized Financial Stewardship",
        text: "Our team of dedicated wealth advisors provides personalized strategies for asset allocation, tax efficiency, philanthropic giving, and intergenerational wealth transfer. We act as your trusted partner, ensuring your wealth serves your life goals.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedServices: ["Asset Management", "Investment Management", "Retirement Risk & Management"],
  },
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = allServicesData[params.slug as keyof typeof allServicesData]
  const pathname = usePathname()

  if (!service) {
    // Fallback to developing page if service not found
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
          src={service.heroImage || "/placeholder.svg?height=800&width=1600"}
          alt={service.title}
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
            {service.title}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            {service.description}
          </motion.p>
        </motion.div>
      </section>
      {/* Content Sections */}
      {service.content.map((block, index) => (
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
      {/* Related Services Section */}
      {service.relatedServices && service.relatedServices.length > 0 && (
        <section className="py-20 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Related Services</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Explore other services that complement {service.title}.
              </p>
            </div>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {service.relatedServices.map((relatedService, index) => {
                const relatedSlug = relatedService.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                const relatedServiceData = allServicesData[relatedSlug as keyof typeof allServicesData]
                if (!relatedServiceData) return null // Skip if related service data is not found

                return (
                  <motion.div key={index} variants={cardVariants}>
                    <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                      <Image
                        src={relatedServiceData.heroImage || "/placeholder.svg?height=400&width=600"}
                        alt={relatedServiceData.title}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                        <CardTitle className="text-white text-2xl mb-2">{relatedServiceData.title}</CardTitle>
                        <CardDescription className="text-slate-200 mb-4">
                          {relatedServiceData.description.substring(0, 80)}...
                        </CardDescription>
                        <Link href={`/services/${relatedSlug}`}>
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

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

// Dummy data for solutions (expanded for content generation)
const allSolutionsData = {
  "account-receivable-finance": {
    title: "Account Receivable Finance",
    description: "Unlock immediate cash flow from your outstanding invoices with our flexible financing solutions.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Accelerate Your Cash Flow",
        text: "Account Receivable Finance allows businesses to convert their outstanding invoices into immediate cash. This solution helps improve liquidity, manage working capital, and support business growth without waiting for customer payments.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Flexible and Efficient Funding",
        text: "Whether through factoring or invoice discounting, we provide quick access to funds, enabling you to meet operational expenses, invest in new opportunities, and maintain a healthy financial position.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Invoice Finance", "Access to Working Capital", "Business Line of Credit"],
  },
  "access-to-working-capital": {
    title: "Access to Working Capital",
    description:
      "Ensure your business has the liquidity it needs for daily operations and strategic growth initiatives.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Fueling Your Daily Operations",
        text: "Working capital is the lifeblood of any business. Horizon Trading and Investments provides flexible solutions to ensure you have consistent access to the funds needed for payroll, inventory, and other operational expenses, allowing you to focus on growth.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Your Business Needs",
        text: "Our working capital solutions include lines of credit, short-term loans, and other flexible financing options designed to match your business cycle and growth aspirations.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Business Line of Credit", "Cash Management", "Supply Chain Finance"],
  },
  "business-line-of-credit": {
    title: "Business Line of Credit",
    description: "A flexible credit facility providing ongoing access to funds for various business needs.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Flexible Funding at Your Fingertips",
        text: "A business line of credit offers unparalleled flexibility, allowing you to draw funds as needed, repay, and then draw again. It's an ideal solution for managing fluctuating cash flow, unexpected expenses, or seizing immediate opportunities.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Empowering Agile Business Management",
        text: "Horizon Trading and Investments provides competitive business lines of credit tailored to your company's size and operational needs, ensuring you always have access to capital when you need it most.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Access to Working Capital", "Commercial Lending", "Invoice Finance"],
  },
  "credit-solution": {
    title: "Credit Solutions",
    description: "Customized credit facilities designed to meet your specific business financing requirements.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Tailored Financial Leverage",
        text: "Horizon Trading and Investments offers a diverse range of credit solutions, from traditional term loans to more complex structured financing. We work closely with clients to understand their unique financial landscape and strategic objectives.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Capital for Growth",
        text: "Our expertise allows us to craft bespoke credit facilities that optimize your capital structure, support expansion plans, and enhance overall financial flexibility, ensuring your business is well-positioned for success.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Commercial Lending", "Project Finance", "Institutional Finance"],
  },
  "country-risk-management": {
    title: "Country Risk Management",
    description: "Mitigate political and economic risks associated with international trade and investment.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Navigating Global Uncertainties",
        text: "Engaging in international trade and investment exposes businesses to various country-specific risks, including political instability, economic downturns, and regulatory changes. Horizon Trading and Investments provides expert country risk management solutions to help you identify, assess, and mitigate these exposures.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Protecting Your International Ventures",
        text: "Our services include political risk insurance, credit insurance, and advisory on navigating complex geopolitical landscapes. We empower you to expand globally with greater confidence and security.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Export Credit Insurance", "Trade Finance", "Foreign Exchange"],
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
    relatedSolutions: ["Export Credit Insurance", "Trade Finance", "Import/Export Bank Loans"],
  },
  "export-credit-insurance": {
    title: "Export Credit Insurance",
    description: "Protect your export sales against commercial and political risks of non-payment.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Safeguarding Your International Sales",
        text: "Export credit insurance protects businesses from the risk of non-payment by foreign buyers due to commercial (e.g., bankruptcy) or political (e.g., war, currency inconvertibility) reasons. Horizon Trading and Investments offers comprehensive solutions to secure your export receivables.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Expand with Confidence",
        text: "By mitigating payment risks, export credit insurance allows you to offer more competitive payment terms to your international customers, expand into new markets, and access better financing options against your insured receivables.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Trade Finance", "Country Risk Management", "Letter of Credit"],
  },
  "letter-of-credit": {
    title: "Letter of Credit",
    description: "A secure payment mechanism for international trade, ensuring payment upon fulfillment of terms.",
    heroImage: "/images/gtf.png",
    content: [
      {
        heading: "Ensuring Secure Global Transactions",
        text: "A Letter of Credit (LC) is a fundamental instrument in international trade, providing a secure payment undertaking from a bank. Horizon Trading and Investments facilitates the issuance and advising of LCs, ensuring that exporters receive payment and importers receive goods as per agreed terms.",
        image: "/images/gtf.png",
      },
      {
        heading: "Mitigating Trade Risks",
        text: "LCS reduce commercial risks for both buyers and sellers by acting as a reliable intermediary. We offer various types of LCs, including standby LCs, transferable LCs, and revolving LCs, tailored to your specific trade needs.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Trade Finance", "Import/Export Bank Loans", "Payment Solution"],
  },
  "minority-owned-business-finance": {
    title: "Minority-Owned Business Finance",
    description:
      "Dedicated financial support and resources for minority-owned businesses to foster growth and success.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering Diverse Entrepreneurship",
        text: "Horizon Trading and Investments is committed to supporting the growth of minority-owned businesses. We provide specialized financial solutions and advisory services designed to address the unique challenges and opportunities faced by these enterprises.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Access to Capital and Resources",
        text: "Our offerings include tailored loans, lines of credit, and connections to government programs and grants. We aim to foster economic inclusion and provide the capital necessary for minority-owned businesses to thrive and contribute to their communities.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["SBA 7A", "Business Line of Credit", "Access to Working Capital"],
  },
  "invoice-finance": {
    title: "Invoice Finance",
    description: "Convert your outstanding invoices into immediate cash to improve working capital and liquidity.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Unlock Your Invoice Value",
        text: "Invoice finance, including factoring and invoice discounting, allows businesses to access funds tied up in their accounts receivable. Instead of waiting 30, 60, or 90 days for customer payments, you can receive a significant portion of the invoice value upfront.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Flexible Funding for Growth",
        text: "This solution provides immediate cash flow, enabling you to pay suppliers, meet payroll, and invest in growth opportunities. It's a flexible alternative to traditional loans, ideal for businesses with strong sales but extended payment terms.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Account Receivable Finance", "Supply Chain Finance", "Purchase Order Finance"],
  },
  "payment-solution": {
    title: "Payment Solutions",
    description: "Efficient and secure payment processing services for businesses, optimizing transactions.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Streamlining Your Transactions",
        text: "Horizon Trading and Investments offers a suite of advanced payment solutions designed to optimize your business transactions, both domestically and internationally. We focus on efficiency, security, and cost-effectiveness.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Global Reach, Local Expertise",
        text: "Our services include secure payment gateways, cross-border payment processing, and treasury management tools. We help businesses manage their payables and receivables with ease, ensuring smooth financial operations.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Cash Management", "Remittance and Cross-Border Payment", "Foreign Exchange"],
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
    relatedSolutions: ["Public Private Partnership (PPP)", "Institutional Finance", "Construction Finance"],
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
    relatedSolutions: ["Supply Chain Finance", "Invoice Finance", "Trade Finance"],
  },
  "remittance-and-cross-border-payment": {
    title: "Remittance and Cross-Border Payment",
    description: "Efficient and secure international money transfer services for businesses and individuals.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Connecting Global Finances",
        text: "Horizon Trading and Investments provides reliable and cost-effective remittance and cross-border payment solutions. We facilitate secure and swift international money transfers for businesses managing global operations and individuals sending funds across borders.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Seamless International Transfers",
        text: "Our platform supports various currencies and payment methods, ensuring compliance with international regulations while offering competitive exchange rates and transparent fees. We make global payments simple and accessible.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Foreign Exchange", "Payment Solution", "Trade Finance"],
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
    relatedSolutions: ["Import/Export Bank Loans", "Export Credit Insurance", "Supply Chain Finance"],
  },
  "climate-and-renewable-energy": {
    title: "Climate and Renewable Energy Finance",
    description: "Financing solutions for sustainable and renewable energy projects, fostering a greener future.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in a Sustainable Future",
        text: "Horizon Trading and Investments is committed to supporting the global transition to a sustainable economy. We provide specialized financing for climate-friendly initiatives and renewable energy projects, including solar, wind, hydro, and geothermal.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Powering Green Innovation",
        text: "Our solutions include project finance, green bonds, and equity investments for renewable energy developers and sustainable infrastructure. We help bring innovative clean energy solutions to market and scale their impact.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Project Finance", "Institutional Finance", "Technology Finance"],
  },
  "import-export-bank-loans": {
    title: "Import/Export Bank Loans",
    description: "Bank-backed loans specifically designed to facilitate import and export transactions.",
    heroImage: "/images/gtf.png",
    content: [
      {
        heading: "Facilitating Global Trade with Bank Support",
        text: "Horizon Trading and Investments partners with leading financial institutions to provide import/export bank loans. These loans are specifically structured to support businesses engaged in international trade, offering competitive rates and flexible terms.",
        image: "/images/gtf.png",
      },
      {
        heading: "Streamlined Access to Trade Capital",
        text: "Whether you need pre-shipment financing to produce goods for export or post-shipment financing to manage receivables from imports, our bank loan solutions ensure you have the necessary capital to execute your international trade strategies efficiently.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Trade Finance", "Export Finance Guarantee", "Letter of Credit"],
  },
  "farm-loans-lumber-timber": {
    title: "Lumber/Timber Farm Loans",
    description: "Specialized loans for forestry and timber operations, supporting sustainable harvesting and growth.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Financing Sustainable Forestry",
        text: "Horizon Trading and Investments offers specialized farm loans for the lumber and timber industry. These loans support sustainable harvesting practices, forest management, and the acquisition of land and equipment for timber production.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Cultivating Long-Term Value",
        text: "Our solutions are designed to meet the unique financial cycles of forestry, providing capital for planting, cultivation, harvesting, and processing. We help timber businesses grow responsibly and efficiently.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Farm Equipment/Lease", "Agricultural & Agribusinesses", "Project Finance"],
  },
  "farm-loans-livestock": {
    title: "Livestock Farm Loans",
    description: "Tailored loans for livestock farming, covering acquisition, breeding, and operational needs.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Supporting Livestock Producers",
        text: "We provide specialized farm loans for livestock operations, including cattle, poultry, swine, and other animal farming. Our financing covers the acquisition of livestock, breeding programs, feed costs, and general operational expenses.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Ensuring Healthy Growth",
        text: "Our solutions are designed to accommodate the unique cycles and capital needs of livestock farming, helping producers manage cash flow and invest in herd expansion, facility upgrades, and sustainable practices.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Agricultural & Agribusinesses", "Farm Equipment/Lease", "Supply Chain Finance"],
  },
  "farm-loans-minority-farmers": {
    title: "Minority Farmers Loans",
    description: "Dedicated financial support and resources for minority farmers to foster growth and sustainability.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering Diverse Agricultural Communities",
        text: "Horizon Trading and Investments is committed to fostering inclusivity in agriculture by providing specialized financial solutions for minority farmers. We aim to break down barriers to capital access and support the growth and sustainability of diverse farming operations.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored Support for Your Farm",
        text: "Our offerings include flexible loans for land acquisition, equipment, operating expenses, and crop production. We also connect minority farmers with relevant government programs and advisory services to ensure their long-term success.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Young, Beginning, and Small Farmers Loans", "Agricultural & Agribusinesses", "SBA 7A"],
  },
  "farm-loans-young-beginning-and-small-farmers": {
    title: "Young, Beginning, and Small Farmers Loans",
    description:
      "Financial assistance and guidance for new and small-scale farmers to establish and grow their operations.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Nurturing the Next Generation of Farmers",
        text: "Horizon Trading and Investments recognizes the vital role of young, beginning, and small farmers in ensuring food security and rural prosperity. We offer specialized loan programs and mentorship to help these farmers overcome initial capital barriers and establish successful agricultural businesses.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Foundations for Agricultural Success",
        text: "Our solutions include loans for land purchase, equipment, operating expenses, and crop insurance. We provide accessible financing and expert guidance to help new and small farmers build a strong foundation for long-term growth and sustainability.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Minority Farmers Loans", "Agricultural & Agribusinesses", "Farm Equipment/Lease"],
  },
  "farm-loans-farm-equipment-lease": {
    title: "Farm Equipment/Lease",
    description: "Flexible financing and leasing options for agricultural machinery and equipment.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Modernizing Your Farm Operations",
        text: "Access to modern farm equipment is crucial for efficiency and productivity. Horizon Trading and Investments provides flexible financing and leasing options for a wide range of agricultural machinery, from tractors and harvesters to irrigation systems and processing equipment.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Agricultural Needs",
        text: "Whether you prefer to own your equipment or benefit from the flexibility of leasing, our solutions are designed to match your cash flow and operational cycles. We help farmers acquire the tools they need to maximize yields and profitability.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Equipment Finance", "Agricultural & Agribusinesses", "Commercial Lending"],
  },
  "farm-loans-fish-farms": {
    title: "Fish Farms Loans",
    description:
      "Specialized loans for aquaculture and fish farming operations, supporting sustainable seafood production.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Financing Sustainable Aquaculture",
        text: "Horizon Trading and Investments offers specialized loans for fish farms and aquaculture operations. We support the development and expansion of sustainable seafood production, from hatchery to harvest.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Cultivating Aquatic Growth",
        text: "Our solutions cover the acquisition of land and water rights, construction of ponds and tanks, purchase of fingerlings, feed, and specialized equipment. We help fish farmers manage their unique operational cycles and grow their businesses responsibly.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Agricultural & Agribusinesses", "Project Finance", "Supply Chain Finance"],
  },
  "farm-loans-horticulture": {
    title: "Horticulture Farm Loans",
    description:
      "Tailored loans for horticulture businesses, including nurseries, greenhouses, and specialty crop farms.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Nurturing Horticultural Ventures",
        text: "We provide specialized farm loans for horticulture businesses, supporting nurseries, greenhouses, fruit and vegetable farms, and floriculture operations. Our financing helps cultivate growth in this diverse agricultural sector.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "From Seed to Market",
        text: "Our solutions cover land acquisition, greenhouse construction, irrigation systems, specialized equipment, and working capital for seasonal needs. We help horticulturalists manage their unique production cycles and expand their market presence.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Agricultural & Agribusinesses", "Farm Equipment/Lease", "Commercial Lending"],
  },
  "sba-programs-sba-7a": {
    title: "SBA 7(a) Loan Program",
    description: "The SBA's primary loan program for small businesses, offering flexible financing for various needs.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Empowering Small Business Growth",
        text: "The SBA 7(a) loan program is the most common and flexible type of SBA loan, designed to help small businesses access capital for a wide range of purposes, including working capital, equipment purchase, real estate acquisition, and business expansion.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Your Partner in SBA Lending",
        text: "Horizon Trading and Investments is an experienced lender under the SBA 7(a) program. We guide small business owners through the application process, helping them secure the financing needed to achieve their entrepreneurial dreams with favorable terms.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["SBA Express", "SBA Export Express", "Access to Working Capital"],
  },
  "sba-programs-sba-express": {
    title: "SBA Express Loan Program",
    description: "Expedited SBA loan processing for smaller loan amounts, offering faster access to capital.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Faster Funding for Small Businesses",
        text: "The SBA Express loan program offers a streamlined application process and faster turnaround times for smaller loan amounts, making it ideal for businesses needing quick access to capital for immediate needs or minor expansions.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Quick Solutions for Urgent Needs",
        text: "Horizon Trading and Investments facilitates SBA Express loans, providing efficient access to funds for working capital, equipment, or other business expenses. We help you navigate the expedited process to get the financing you need without delay.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["SBA 7A", "Business Line of Credit", "Access to Working Capital"],
  },
  "sba-programs-sba-export-express": {
    title: "SBA Export Express Loan Program",
    description: "Streamlined financing for small businesses engaged in export activities.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Accelerating Your Global Reach",
        text: "The SBA Export Express loan program provides a simplified and expedited way for small businesses to obtain financing for export-related activities. It's designed to help companies cover the costs associated with international sales and market development.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Supporting International Trade",
        text: "Horizon Trading and Investments helps businesses access Export Express loans for working capital, equipment, and other expenses related to fulfilling export orders, participating in trade shows, or developing foreign markets. Expand your international sales with confidence.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Export Working Capital", "International Trade Loan", "Trade Finance"],
  },
  "sba-programs-export-working-capital": {
    title: "SBA Export Working Capital Program",
    description: "Loans to support the working capital needs of small businesses engaged in export sales.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Fueling Your Export Operations",
        text: "The SBA Export Working Capital Program (EWCP) provides loans to help small businesses finance their export transactions. It ensures you have the necessary liquidity to fulfill international orders, from production to shipment and payment collection.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Seamless Export Financing",
        text: "Horizon Trading and Investments assists businesses in securing EWCP loans, which can be used for pre-shipment working capital, inventory, and accounts receivable related to export sales. This program helps mitigate the risks and financial strain of international trade.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["SBA Export Express", "Trade Finance", "Purchase Order Finance"],
  },
  "sba-programs-international-trade": {
    title: "SBA International Trade Loan Program",
    description:
      "Long-term financing for small businesses engaged in international trade or adversely affected by imports.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Investing in Global Competitiveness",
        text: "The SBA International Trade Loan Program offers long-term financing to small businesses that are engaged in international trade or have been adversely affected by foreign competition. These loans can be used for working capital, equipment, and real estate.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Strategic Support for Global Businesses",
        text: "Horizon Trading and Investments helps businesses access International Trade Loans to expand their export capabilities, retool to compete with imports, or acquire foreign assets. This program is key for businesses looking to thrive in the global marketplace.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["SBA Export Express", "Trade Finance", "Project Finance"],
  },
  "sba-programs-sba-cap-lines": {
    title: "SBA CAPLines Loan Program",
    description:
      "Revolving lines of credit for small businesses to meet short-term and cyclical working capital needs.",
    heroImage: "/placeholder.svg?height=400&width=800",
    content: [
      {
        heading: "Flexible Capital for Cyclical Needs",
        text: "The SBA CAPLines program provides revolving lines of credit to help small businesses meet their short-term and cyclical working capital needs. It's designed for businesses that experience seasonal fluctuations, contract-based work, or need to finance inventory.",
        image: "/placeholder.svg?height=200&width=400",
      },
      {
        heading: "Tailored for Your Business Cycle",
        text: "Horizon Trading and Investments assists businesses in securing various types of CAPLines, including seasonal, contract, builder, and standard asset-based lines. This program offers the flexibility to manage cash flow effectively throughout your business cycle.",
        image: "/placeholder.svg?height=200&width=400",
      },
    ],
    relatedSolutions: ["Business Line of Credit", "Access to Working Capital", "Invoice Finance"],
  },
  "technology-finance": {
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
    relatedSolutions: ["Commercial Lending", "Equipment Finance", "Investment Management"],
  },
}

export default function SolutionDetailPage({ params }: { params: { slug: string } }) {
  const solution = allSolutionsData[params.slug as keyof typeof allSolutionsData]
  const pathname = usePathname()

  if (!solution) {
    // Fallback to developing page if solution not found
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
          src={solution.heroImage || "/placeholder.svg?height=800&width=1600"}
          alt={solution.title}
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
            {solution.title}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl lg:text-2xl max-w-3xl mx-auto">
            {solution.description}
          </motion.p>
        </motion.div>
      </section>
      {/* Content Sections */}
      {solution.content.map((block, index) => (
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
      {/* Related Solutions Section */}
      {solution.relatedSolutions && solution.relatedSolutions.length > 0 && (
        <section className="py-20 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Related Solutions</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Explore other solutions that complement {solution.title}.
              </p>
            </div>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {solution.relatedSolutions.map((relatedSolution, index) => {
                const relatedSlug = relatedSolution.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                const relatedSolutionData = allSolutionsData[relatedSlug as keyof typeof allSolutionsData]
                if (!relatedSolutionData) return null // Skip if related solution data is not found

                return (
                  <motion.div key={index} variants={cardVariants}>
                    <Card className="relative h-80 overflow-hidden rounded-lg shadow-lg group">
                      <Image
                        src={relatedSolutionData.heroImage || "/placeholder.svg?height=400&width=600"}
                        alt={relatedSolutionData.title}
                        layout="fill"
                        objectFit="cover"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col justify-end p-6">
                        <CardTitle className="text-white text-2xl mb-2">{relatedSolutionData.title}</CardTitle>
                        <CardDescription className="text-slate-200 mb-4">
                          {relatedSolutionData.description.substring(0, 80)}...
                        </CardDescription>
                        <Link href={`/solutions/${relatedSlug}`}>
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

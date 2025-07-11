import Link from "next/link"
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img src="/images/horizon-logo.png" alt="Horizon Trading & Investments LLC" className="h-16 w-auto mb-4" />
            <p className="text-slate-300 mb-4">
              Strategic Investment In Every Direction - Your global partner in trade finance, investment solutions, and
              business growth.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-slate-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-slate-300 hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-300 hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/investors" className="text-slate-300 hover:text-white">
                  Investor Relations
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Key Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/trade-finance" className="text-slate-300 hover:text-white">
                  Trade Finance
                </Link>
              </li>
              <li>
                <Link href="/services/investment-management" className="text-slate-300 hover:text-white">
                  Investment Management
                </Link>
              </li>
              <li>
                <Link href="/services/asset-management" className="text-slate-300 hover:text-white">
                  Asset Management
                </Link>
              </li>
              <li>
                <Link href="/services/commercial-lending" className="text-slate-300 hover:text-white">
                  Commercial Lending
                </Link>
              </li>
              <li>
                <Link href="/services/project-finance" className="text-slate-300 hover:text-white">
                  Project Finance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-slate-400" />
                <span className="text-slate-300">123 Financial District, New York, NY 10004</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-slate-400" />
                <span className="text-slate-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-slate-400" />
                <span className="text-slate-300">info@horizontrading.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">© 2024 Horizon Trading and Investments. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-slate-400 hover:text-white text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-400 hover:text-white text-sm">
                Terms of Service
              </Link>
              <Link href="/compliance" className="text-slate-400 hover:text-white text-sm">
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

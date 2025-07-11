import Link from "next/link"
import { Home } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function DevelopingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">Page Under Development</h1>
        <p className="text-xl text-slate-600 mb-8 max-w-md">
          We're working hard to bring you this content. Please check back soon!
        </p>
        <Link href="/">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            <Home className="mr-2 h-5 w-5" />
            Go to Homepage
          </Button>
        </Link>
      </main>
      <Footer />
    </div>
  )
}

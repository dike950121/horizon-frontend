import type React from "react"
import type { Metadata } from "next"

import "./globals.css"
import { Inter } from "next/font/google"
import ClientLayoutWrapper from "./client-layout-wrapper" // Import the new client component

const inter = Inter({ subsets: ["latin"] })

// Define metadata directly in the root layout (Server Component)
export const metadata: Metadata = {
  title: "Horizon Trading",
  description: "Global trading and investment solutions.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Wrap children with the new client component which now includes ThemeProvider */}
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  )
}

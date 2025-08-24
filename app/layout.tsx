import "./globals.css"
import { Inter, Montserrat } from "next/font/google"
import type React from "react"
import type { Metadata } from "next"

const inter = Inter({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap"
})

const montserrat = Montserrat({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap"
})

export const metadata: Metadata = {
  title: "Streamline - Modern Business Solutions",
  description: "Streamline delivers beautiful, efficient software solutions designed to make your business more productive and profitable.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} font-sans bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  )
}

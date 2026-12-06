import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { MotionConfig } from "motion/react"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Yash Gupta — Full-Stack Developer & AI Builder",
  description: "Portfolio of Yash Gupta: full-stack development, AI-powered products, and thoughtful digital experiences.",
  openGraph: {
    title: "Yash Gupta — Developer & AI Builder",
    description: "I build thoughtful digital experiences for the real world.",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}

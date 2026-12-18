import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { MotionConfig } from "motion/react"
import { GlobalCursorLight } from "@/components/global-cursor-light"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://developer-yashgupta.vercel.app"),
  title: "Yash Gupta — Software Engineer | Full-Stack, Backend APIs & Applied AI",
  description: "Yash Gupta is a Software Engineer and MCA candidate focused on backend APIs, full-stack applications, and fault-tolerant AI systems.",
  openGraph: {
    title: "Yash Gupta — Software Engineer",
    description: "Backend APIs, full-stack engineering, and applied AI.",
    url: "https://developer-yashgupta.vercel.app",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <MotionConfig reducedMotion="user">
          {children}
          <GlobalCursorLight />
        </MotionConfig>
      </body>
    </html>
  )
}

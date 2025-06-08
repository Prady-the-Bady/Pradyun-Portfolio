import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ParticleBackground } from "@/components/particle-background"
import { EnhancedCustomCursor } from "@/components/enhanced-custom-cursor"
import { ScrollProgress } from "@/components/scroll-progress"
import { LoadingScreen } from "@/components/loading-screen"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pradyun Kumar Sinha | Developer Portfolio",
  description: "Aspiring developer, tech explorer, and creative mind from BITS Pilani, Dubai",
  keywords: ["developer", "portfolio", "next.js", "react", "web development", "BITS Pilani"],
  authors: [{ name: "Pradyun Kumar Sinha" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pradyun-portfolio.vercel.app",
    title: "Pradyun Kumar Sinha | Developer Portfolio",
    description: "Aspiring developer, tech explorer, and creative mind from BITS Pilani, Dubai",
    siteName: "Pradyun Kumar Sinha Portfolio",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            <LoadingScreen />
            <ScrollProgress />
            <ParticleBackground />
            <EnhancedCustomCursor />
            {children}
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}

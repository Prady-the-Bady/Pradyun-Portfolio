"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDown, ExternalLink, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FloatingTechIcons } from "./floating-tech-icons"
import { TiltCard } from "./tilt-card"

export function EnhancedHeroSection() {
  const [typedText, setTypedText] = useState("")
  const [subTypedText, setSubTypedText] = useState("")
  const fullText = "Hi, I'm Pradyun Kumar Sinha"
  const subText = "Aspiring Developer • Tech Explorer • Creative Mind"
  const typingSpeed = 100
  const typingDelay = 1000

  useEffect(() => {
    let currentIndex = 0
    let timer: NodeJS.Timeout

    const typeMainText = () => {
      if (currentIndex < fullText.length) {
        setTypedText(fullText.substring(0, currentIndex + 1))
        currentIndex++
        timer = setTimeout(typeMainText, typingSpeed)
      } else {
        setTimeout(typeSubText, typingDelay)
      }
    }

    let subIndex = 0
    const typeSubText = () => {
      if (subIndex < subText.length) {
        setSubTypedText(subText.substring(0, subIndex + 1))
        subIndex++
        timer = setTimeout(typeSubText, typingSpeed / 1.5)
      }
    }

    timer = setTimeout(typeMainText, typingDelay)

    return () => clearTimeout(timer)
  }, [])

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden pt-16"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20 dark:from-blue-900/30 dark:via-purple-900/20 dark:to-pink-900/30 animate-gradient" />
        <FloatingTechIcons />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container flex flex-col items-center text-center"
      >
        <TiltCard className="w-full max-w-4xl">
          <div className="relative">
            {/* Profile Image */}
            <motion.div
              className="relative mx-auto mb-8 w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-blue-500/50 dark:border-blue-400/50 shadow-2xl shadow-blue-500/20 dark:shadow-blue-400/10"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 dark:from-blue-400/20 dark:to-violet-400/20" />
              <img src="/images/pradyun-profile.jpg" alt="Pradyun Kumar Sinha" className="w-full h-full object-cover" />
            </motion.div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 mb-4">
              {typedText}
              <span className="inline-block w-1 h-8 ml-1 bg-blue-500 dark:bg-blue-400 animate-blink" />
            </h1>

            <h2 className="mt-4 text-xl sm:text-2xl md:text-3xl text-slate-700 dark:text-slate-300">
              {subTypedText}
              {subTypedText === subText && (
                <span className="inline-block w-1 h-6 ml-1 bg-violet-500 dark:bg-violet-400 animate-blink" />
              )}
            </h2>
          </div>
        </TiltCard>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          <Button
            onClick={scrollToProjects}
            size="lg"
            className="relative group bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white"
          >
            See My Work
            <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            <span className="absolute -inset-1 -z-10 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 opacity-30 blur group-hover:opacity-50 transition-opacity" />
          </Button>

          <Button
            onClick={scrollToContact}
            size="lg"
            variant="outline"
            className="relative group border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Let's Connect
            <MessageSquare className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            <span className="absolute -inset-1 -z-10 rounded-lg bg-gradient-to-r from-blue-400/20 to-violet-400/20 opacity-0 blur group-hover:opacity-100 transition-opacity" />
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4, duration: 0.8 }}
        className="absolute bottom-8"
      >
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full animate-bounce"
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        >
          <ArrowDown className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          <span className="sr-only">Scroll Down</span>
        </Button>
      </motion.div>
    </section>
  )
}

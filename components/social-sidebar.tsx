"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Github, Linkedin, Instagram, MessageSquare, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SocialSidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Prady-the-Bady",
      icon: Github,
      color: "hover:text-gray-900 dark:hover:text-gray-100",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/pradyun-kumar-sinha",
      icon: Linkedin,
      color: "hover:text-blue-600 dark:hover:text-blue-400",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/pradyun.sinha",
      icon: Instagram,
      color: "hover:text-pink-600 dark:hover:text-pink-400",
    },
    {
      name: "Snapchat",
      url: "https://snapchat.com/add/pradyun.sinha",
      icon: MessageSquare,
      color: "hover:text-yellow-500 dark:hover:text-yellow-400",
    },
  ]

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative"
      >
        {/* Connection Button */}
        <Button
          variant="default"
          size="icon"
          className="relative z-10 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 rounded-full shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Share2 className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
          <span className="sr-only">Toggle Connections</span>
        </Button>

        {/* Social Links */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="absolute left-0 top-0 flex flex-col gap-3 pt-16"
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {socialLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.1,
                    ease: "easeInOut",
                  }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`relative group bg-white/10 dark:bg-slate-900/10 backdrop-blur-lg border border-white/20 dark:border-slate-700/20 hover:bg-white/20 dark:hover:bg-slate-800/20 transition-all duration-300 ${link.color}`}
                    asChild
                  >
                    <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                      <link.icon className="w-5 h-5" />
                      <span className="absolute left-full ml-3 px-2 py-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {link.name}
                      </span>
                    </a>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

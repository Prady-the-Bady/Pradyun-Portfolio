"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Github, Linkedin, Instagram, MessageSquare, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ConnectButton() {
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
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <Button
        variant="ghost"
        size="sm"
        className="relative group bg-white/10 dark:bg-slate-900/10 backdrop-blur-lg border border-white/20 dark:border-slate-700/20 hover:bg-white/20 dark:hover:bg-slate-800/20 transition-all duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Share2 className={`w-4 h-4 mr-2 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
        Connect
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full right-0 mt-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border border-white/20 dark:border-slate-700/20 rounded-lg p-2 shadow-lg min-w-[140px]"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {socialLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{
                  duration: 0.2,
                  delay: index * 0.05,
                }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full justify-start gap-2 mb-1 last:mb-0 ${link.color}`}
                  asChild
                >
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <link.icon className="w-4 h-4" />
                    {link.name}
                  </a>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

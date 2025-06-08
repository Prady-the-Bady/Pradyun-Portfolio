"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Mail, Github, Linkedin, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { icon: Mail, label: "Email", href: "mailto:pradyun4kumar4sinha4@gmail.com" },
    { icon: Github, label: "GitHub", href: "https://github.com/Prady-the-Bady" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/pradyun-kumar-sinha" },
    { icon: MessageSquare, label: "WhatsApp", href: "https://wa.me/971582058414" },
  ]

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-16 left-0 space-y-3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            {actions.map((action, index) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Button
                  size="icon"
                  variant="secondary"
                  className="w-12 h-12 rounded-full shadow-lg backdrop-blur-lg bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700"
                  asChild
                >
                  <a href={action.href} target="_blank" rel="noopener noreferrer">
                    <action.icon className="w-5 h-5" />
                    <span className="sr-only">{action.label}</span>
                  </a>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="icon"
        className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus className="w-6 h-6" />
        </motion.div>
      </Button>
    </div>
  )
}

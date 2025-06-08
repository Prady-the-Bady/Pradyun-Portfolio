"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"
import { Sun, Moon, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"

const themes = [
  { name: "light", icon: Sun, label: "Light" },
  { name: "dark", icon: Moon, label: "Dark" },
  { name: "system", icon: Monitor, label: "System" },
]

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)

    // Check if user has manually set a theme before
    const hasManualTheme = localStorage.getItem("theme-preference")

    if (!hasManualTheme) {
      // First time visitor - set theme based on time of day
      const hour = new Date().getHours()
      const timeBasedTheme = hour >= 6 && hour < 18 ? "light" : "dark"

      setTheme(timeBasedTheme)
      localStorage.setItem("initial-theme-set", "true")
    }
  }, [setTheme])

  if (!mounted) {
    return null
  }

  const currentTheme = themes.find((t) => t.name === theme) || themes[2]

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)
    // Mark that user has manually selected a theme
    localStorage.setItem("theme-preference", newTheme)
    setIsOpen(false)
  }

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
    >
      <Button
        variant="ghost"
        size="sm"
        className="relative group bg-white/10 dark:bg-slate-900/10 backdrop-blur-lg border border-white/20 dark:border-slate-700/20 hover:bg-white/20 dark:hover:bg-slate-800/20 transition-all duration-300"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle theme menu"
      >
        <currentTheme.icon className="w-4 h-4" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full right-0 mt-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border border-white/20 dark:border-slate-700/20 rounded-lg p-2 shadow-lg min-w-[120px]"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {themes.map((themeOption) => (
              <Button
                key={themeOption.name}
                variant={theme === themeOption.name ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start gap-2 mb-1 last:mb-0"
                onClick={() => handleThemeChange(themeOption.name)}
              >
                <themeOption.icon className="w-4 h-4" />
                {themeOption.label}
              </Button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

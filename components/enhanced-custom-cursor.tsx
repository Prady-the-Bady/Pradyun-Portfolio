"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MousePointer, ExternalLink, Github, Mail, Code, Eye, Download } from "lucide-react"

interface CursorState {
  x: number
  y: number
  isPointer: boolean
  isHidden: boolean
  isClicking: boolean
  cursorType: "default" | "pointer" | "text" | "link" | "github" | "email" | "code" | "view" | "download"
  text?: string
}

export function EnhancedCustomCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: 0,
    y: 0,
    isPointer: false,
    isHidden: false,
    isClicking: false,
    cursorType: "default",
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      setCursor((prev) => ({ ...prev, x: e.clientX, y: e.clientY }))

      // Check element type for cursor customization
      const target = e.target as HTMLElement
      const isClickable =
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest('[role="button"]') ||
        window.getComputedStyle(target).cursor === "pointer"

      let cursorType: CursorState["cursorType"] = "default"
      let text = ""

      // Determine cursor type based on element
      if (target.closest('[data-cursor="github"]') || target.closest('a[href*="github"]')) {
        cursorType = "github"
        text = "View Code"
      } else if (target.closest('[data-cursor="email"]') || target.closest('a[href^="mailto"]')) {
        cursorType = "email"
        text = "Send Email"
      } else if (target.closest('[data-cursor="link"]') || target.closest('a[href^="http"]')) {
        cursorType = "link"
        text = "Visit Site"
      } else if (target.closest('[data-cursor="view"]') || target.closest(".project-card")) {
        cursorType = "view"
        text = "View Project"
      } else if (target.closest('[data-cursor="download"]')) {
        cursorType = "download"
        text = "Download"
      } else if (target.closest("code") || target.closest("pre")) {
        cursorType = "code"
        text = "Code"
      } else if (target.tagName.toLowerCase() === "input" || target.tagName.toLowerCase() === "textarea") {
        cursorType = "text"
      } else if (isClickable) {
        cursorType = "pointer"
      }

      setCursor((prev) => ({
        ...prev,
        isPointer: isClickable,
        cursorType,
        text,
      }))
    }

    const handleMouseDown = () => setCursor((prev) => ({ ...prev, isClicking: true }))
    const handleMouseUp = () => setCursor((prev) => ({ ...prev, isClicking: false }))
    const handleMouseLeave = () => setCursor((prev) => ({ ...prev, isHidden: true }))
    const handleMouseEnter = () => setCursor((prev) => ({ ...prev, isHidden: false }))

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    // Hide default cursor
    document.body.style.cursor = "none"

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.body.style.cursor = "auto"
    }
  }, [])

  if (!mounted || typeof window === "undefined") return null

  const getCursorIcon = () => {
    switch (cursor.cursorType) {
      case "github":
        return Github
      case "email":
        return Mail
      case "link":
        return ExternalLink
      case "view":
        return Eye
      case "download":
        return Download
      case "code":
        return Code
      default:
        return MousePointer
    }
  }

  const getCursorColor = () => {
    switch (cursor.cursorType) {
      case "github":
        return "from-gray-500 to-gray-700"
      case "email":
        return "from-blue-500 to-blue-700"
      case "link":
        return "from-green-500 to-green-700"
      case "view":
        return "from-purple-500 to-purple-700"
      case "download":
        return "from-orange-500 to-orange-700"
      case "code":
        return "from-yellow-500 to-yellow-700"
      case "pointer":
        return "from-blue-500 to-violet-600"
      default:
        return "from-slate-400 to-slate-600"
    }
  }

  const CursorIcon = getCursorIcon()

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
      {/* Main cursor */}
      <motion.div
        className="absolute"
        animate={{
          x: cursor.x - 16,
          y: cursor.y - 16,
          opacity: cursor.isHidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <motion.div
          className={`w-8 h-8 rounded-full border-2 border-white shadow-lg bg-gradient-to-br ${getCursorColor()}`}
          animate={{
            scale: cursor.isPointer ? 1.5 : cursor.isClicking ? 0.8 : 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <CursorIcon className="w-4 h-4 text-white" />
          </div>
        </motion.div>
      </motion.div>

      {/* Cursor trail */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-white/50 shadow-sm"
        animate={{
          x: cursor.x - 4,
          y: cursor.y - 4,
          opacity: cursor.isHidden ? 0 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.1 }}
      />

      {/* Cursor text */}
      <AnimatePresence>
        {cursor.text && cursor.isPointer && (
          <motion.div
            className="absolute pointer-events-none"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              x: cursor.x + 20,
              y: cursor.y - 10,
            }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div
              className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getCursorColor()} shadow-lg backdrop-blur-sm`}
            >
              {cursor.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple effect on click */}
      <AnimatePresence>
        {cursor.isClicking && (
          <motion.div
            className="absolute pointer-events-none"
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{
              scale: 3,
              opacity: 0,
              x: cursor.x - 16,
              y: cursor.y - 16,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getCursorColor()}`} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"

export function EasterEgg() {
  const [sequence, setSequence] = useState("")
  const [showEasterEgg, setShowEasterEgg] = useState(false)
  const targetSequence = "bady"

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const newSequence = (sequence + event.key.toLowerCase()).slice(-targetSequence.length)
      setSequence(newSequence)

      if (newSequence === targetSequence) {
        setShowEasterEgg(true)
        setTimeout(() => setShowEasterEgg(false), 3000)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [sequence])

  return (
    <AnimatePresence>
      {showEasterEgg && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", duration: 0.8 }}
          >
            <Sparkles className="w-6 h-6 animate-spin" />
            <span className="text-xl font-bold">You found the Easter Egg! 🎉</span>
            <Sparkles className="w-6 h-6 animate-spin" />
          </motion.div>

          {/* Confetti effect */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full"
              initial={{
                x: "50vw",
                y: "50vh",
                scale: 0,
              }}
              animate={{
                x: `${50 + (Math.random() - 0.5) * 100}vw`,
                y: `${50 + (Math.random() - 0.5) * 100}vh`,
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 0.5,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"

import { motion } from "framer-motion"
import { Code, Database, Globe, Smartphone, Zap, Cpu } from "lucide-react"

export function FloatingTechIcons() {
  const icons = [
    { icon: Code, color: "text-blue-400", delay: 0 },
    { icon: Globe, color: "text-green-500", delay: 0.1 },
    { icon: Database, color: "text-purple-500", delay: 0.2 },
    { icon: Smartphone, color: "text-pink-500", delay: 0.3 },
    { icon: Zap, color: "text-yellow-500", delay: 0.4 },
    { icon: Cpu, color: "text-cyan-500", delay: 0.5 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute text-3xl ${item.color} opacity-20`}
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: 0,
          }}
          animate={{
            x: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
            y: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Number.POSITIVE_INFINITY,
            delay: item.delay,
            ease: "linear",
          }}
        >
          <item.icon className="w-8 h-8" />
        </motion.div>
      ))}
    </div>
  )
}

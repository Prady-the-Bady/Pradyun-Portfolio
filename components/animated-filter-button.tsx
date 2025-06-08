"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface AnimatedFilterButtonProps {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  count?: number
}

export function AnimatedFilterButton({ active, onClick, children, count }: AnimatedFilterButtonProps) {
  return (
    <Button variant={active ? "default" : "outline"} size="sm" onClick={onClick} className="relative">
      <motion.span
        initial={false}
        animate={{
          scale: active ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {children}
      </motion.span>

      {count !== undefined && (
        <motion.span
          className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
            active ? "bg-white/20 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
          }`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{ delay: 0.1 }}
        >
          {count}
        </motion.span>
      )}

      {active && (
        <motion.span
          className="absolute inset-0 rounded-md bg-blue-500/20 dark:bg-blue-400/20"
          layoutId="filterHighlight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </Button>
  )
}

"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface Skill {
  name: string
  level: number
  category: string
}

export function SkillRadarChart({ skills }: { skills: Skill[] }) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  // Calculate positions on the radar chart
  const getCoordinates = (index: number, total: number, radius: number, level: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2
    const adjustedRadius = (radius * level) / 100
    return {
      x: adjustedRadius * Math.cos(angle),
      y: adjustedRadius * Math.sin(angle),
    }
  }

  const radius = 120
  const centerX = radius + 40
  const centerY = radius + 40

  const getCategoryColor = (category: string): string => {
    switch (category.toLowerCase()) {
      case "frontend":
        return "fill-blue-500 dark:fill-blue-400"
      case "backend":
        return "fill-violet-500 dark:fill-violet-400"
      case "tools":
        return "fill-pink-500 dark:fill-pink-400"
      case "other":
        return "fill-orange-500 dark:fill-orange-400"
      default:
        return "fill-slate-500 dark:fill-slate-400"
    }
  }

  return (
    <div className="flex justify-center">
      <div className="relative" style={{ width: radius * 2 + 80, height: radius * 2 + 80 }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${radius * 2 + 80} ${radius * 2 + 80}`}>
          {/* Background circles */}
          {[0.2, 0.4, 0.6, 0.8, 1].map((circle, i) => (
            <circle
              key={i}
              cx={centerX}
              cy={centerY}
              r={radius * circle}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.1}
              className="text-slate-400 dark:text-slate-600"
            />
          ))}

          {/* Category lines */}
          {skills.map((_, i) => {
            const { x, y } = getCoordinates(i, skills.length, radius, 100)
            return (
              <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={centerX + x}
                y2={centerY + y}
                stroke="currentColor"
                strokeOpacity={0.1}
                className="text-slate-400 dark:text-slate-600"
              />
            )
          })}

          {/* Skill polygon */}
          <motion.polygon
            points={skills
              .map((skill, i) => {
                const { x, y } = getCoordinates(i, skills.length, radius, skill.level)
                return `${centerX + x},${centerY + y}`
              })
              .join(" ")}
            fill="url(#skillGradient)"
            fillOpacity={0.3}
            stroke="url(#skillGradient)"
            strokeWidth={2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />

          {/* Skill points */}
          {skills.map((skill, i) => {
            const { x, y } = getCoordinates(i, skills.length, radius, skill.level)
            const isHovered = hoveredSkill === skill.name

            return (
              <motion.circle
                key={i}
                cx={centerX + x}
                cy={centerY + y}
                r={isHovered ? 6 : 4}
                className={`${getCategoryColor(skill.category)} cursor-pointer`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: isHovered ? 1.2 : 1 }}
                transition={{ delay: i * 0.05 }}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              />
            )
          })}

          {/* Gradient definition */}
          <defs>
            <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        {/* Skill labels */}
        {skills.map((skill, i) => {
          const { x, y } = getCoordinates(i, skills.length, radius + 25, 100)
          return (
            <motion.div
              key={i}
              className={`absolute text-xs font-medium transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
                hoveredSkill === skill.name
                  ? "text-blue-600 dark:text-blue-400 font-bold"
                  : "text-slate-700 dark:text-slate-300"
              }`}
              style={{
                left: centerX + x,
                top: centerY + y,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {skill.name}
            </motion.div>
          )
        })}

        {/* Hover info */}
        {hoveredSkill && (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-lg text-center border border-slate-200 dark:border-slate-700"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="font-bold">{hoveredSkill}</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {skills.find((s) => s.name === hoveredSkill)?.level}% Proficiency
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

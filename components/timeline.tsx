"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Trophy, Code, Award, Users, Calendar } from "lucide-react"

interface TimelineEvent {
  id: number
  title: string
  description: string
  date: string
  month?: string
  type: "education" | "achievement" | "project" | "certification" | "leadership"
  icon: React.ComponentType<{ className?: string }>
}

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    title: "First Full-Stack Project",
    description:
      "Built EcoTrack, my first comprehensive full-stack application using React, Node.js, and AI integration for carbon footprint tracking.",
    date: "2023",
    month: "March",
    type: "project",
    icon: Code,
  },
  {
    id: 2,
    title: "Open Source Contributions",
    description:
      "Started contributing to major open-source projects, learning collaborative development and gaining recognition in the developer community.",
    date: "2023",
    month: "June",
    type: "project",
    icon: Code,
  },
  {
    id: 3,
    title: "Started at BITS Pilani, Dubai",
    description:
      "Began my journey in Computer Science at BITS Pilani Dubai Campus, diving deep into programming fundamentals and software development.",
    date: "2024",
    month: "August",
    type: "education",
    icon: GraduationCap,
  },
  {
    id: 4,
    title: "Dubai Tech Hackathon",
    description:
      "Participated in Dubai's largest tech hackathon, collaborating with international teams to build innovative solutions under 48-hour deadlines.",
    date: "2024",
    month: "October",
    type: "achievement",
    icon: Trophy,
  },
  {
    id: 5,
    title: "AI/ML Specialization",
    description:
      "Completed advanced certification in Machine Learning and AI from Stanford Online, expanding expertise into artificial intelligence technologies.",
    date: "2024",
    month: "November",
    type: "certification",
    icon: Award,
  },
  {
    id: 6,
    title: "DevCollab Platform Launch",
    description:
      "Launched DevCollab, a real-time collaborative coding platform that gained 500+ users in the first month and featured on Product Hunt.",
    date: "2024",
    month: "December",
    type: "achievement",
    icon: Trophy,
  },
  {
    id: 7,
    title: "ACM Technical Executive",
    description:
      "Appointed as Technical Executive at ACM Student Chapter, leading technical workshops, organizing coding competitions, and mentoring junior members.",
    date: "2025",
    month: "January",
    type: "leadership",
    icon: Users,
  },
]

export function Timeline() {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "education":
        return "from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-500"
      case "achievement":
        return "from-yellow-500 to-orange-500 dark:from-yellow-400 dark:to-orange-400"
      case "project":
        return "from-green-500 to-emerald-600 dark:from-green-400 dark:to-emerald-500"
      case "certification":
        return "from-purple-500 to-violet-600 dark:from-purple-400 dark:to-violet-500"
      case "leadership":
        return "from-red-500 to-pink-600 dark:from-red-400 dark:to-pink-500"
      default:
        return "from-slate-500 to-slate-600 dark:from-slate-400 dark:to-slate-500"
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "education":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200 border-blue-200 dark:border-blue-700"
      case "achievement":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200 border-yellow-200 dark:border-yellow-700"
      case "project":
        return "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200 border-green-200 dark:border-green-700"
      case "certification":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200 border-purple-200 dark:border-purple-700"
      case "leadership":
        return "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200 border-red-200 dark:border-red-700"
      default:
        return "bg-slate-100 text-slate-800 dark:bg-slate-900/50 dark:text-slate-200 border-slate-200 dark:border-slate-700"
    }
  }

  const getCardBorderColor = (type: string) => {
    switch (type) {
      case "education":
        return "border-l-blue-500 dark:border-l-blue-400"
      case "achievement":
        return "border-l-yellow-500 dark:border-l-yellow-400"
      case "project":
        return "border-l-green-500 dark:border-l-green-400"
      case "certification":
        return "border-l-purple-500 dark:border-l-purple-400"
      case "leadership":
        return "border-l-red-500 dark:border-l-red-400"
      default:
        return "border-l-slate-500 dark:border-l-slate-400"
    }
  }

  return (
    <section id="timeline" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Journey
        </motion.h2>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Enhanced Timeline line with gradient */}
            <div className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-violet-500 dark:from-blue-400 dark:via-purple-400 dark:to-violet-400 rounded-full shadow-lg" />

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  className="relative flex items-start gap-8"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Enhanced Timeline dot with glow effect */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${getTypeColor(event.type)} shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300`}
                    >
                      <event.icon className="w-10 h-10 text-white drop-shadow-lg" />
                    </div>
                    {/* Glow effect */}
                    <div
                      className={`absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-br ${getTypeColor(event.type)} opacity-20 blur-xl animate-pulse`}
                    />
                  </div>

                  {/* Enhanced Content */}
                  <div className="flex-1 min-w-0">
                    <Card
                      className={`border-l-4 ${getCardBorderColor(event.type)} shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm`}
                    >
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-slate-100">
                              {event.title}
                            </h3>
                            <div className="flex items-center gap-2 mb-3">
                              <Calendar className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                              <span className="text-slate-600 dark:text-slate-400 font-medium">
                                {event.month} {event.date}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge
                              variant="outline"
                              className={`${getTypeBadgeColor(event.type)} font-semibold px-3 py-1 text-sm capitalize`}
                            >
                              {event.type}
                            </Badge>
                            <Badge
                              variant="secondary"
                              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold px-3 py-1"
                            >
                              {event.date}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                          {event.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Timeline end indicator */}
            <motion.div
              className="relative flex justify-center mt-12"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 dark:from-blue-400 dark:to-violet-400 shadow-lg" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

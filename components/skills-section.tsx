"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

interface Skill {
  name: string
  icon: string
  level: number
  category: "frontend" | "backend" | "tools" | "other"
}

const SKILLS: Skill[] = [
  { name: "React", icon: "⚛️", level: 85, category: "frontend" },
  { name: "Next.js", icon: "▲", level: 80, category: "frontend" },
  { name: "Tailwind CSS", icon: "🎨", level: 90, category: "frontend" },
  { name: "JavaScript", icon: "📜", level: 85, category: "frontend" },
  { name: "TypeScript", icon: "🔷", level: 75, category: "frontend" },
  { name: "HTML/CSS", icon: "🌐", level: 95, category: "frontend" },
  { name: "Node.js", icon: "🟢", level: 70, category: "backend" },
  { name: "Git", icon: "🔄", level: 80, category: "tools" },
  { name: "AI/ML Basics", icon: "🤖", level: 60, category: "other" },
]

export function SkillsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Tech Stack & Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6">What I Work With</h3>
            <p className="text-slate-700 dark:text-slate-300 mb-6">
              I specialize in modern web technologies, with a focus on creating responsive, accessible, and performant
              user interfaces. My toolkit includes:
            </p>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-950/50 dark:to-violet-950/50 border-blue-200 dark:border-blue-800">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Frontend</h4>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    <li>React & Next.js</li>
                    <li>Tailwind CSS</li>
                    <li>JavaScript/TypeScript</li>
                    <li>Framer Motion</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-violet-50 to-pink-50 dark:from-violet-950/50 dark:to-pink-950/50 border-violet-200 dark:border-violet-800">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-violet-700 dark:text-violet-300 mb-2">Backend</h4>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    <li>Node.js</li>
                    <li>Express</li>
                    <li>API Integration</li>
                    <li>Basic Database Design</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-pink-50 to-orange-50 dark:from-pink-950/50 dark:to-orange-950/50 border-pink-200 dark:border-pink-800">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-pink-700 dark:text-pink-300 mb-2">Tools</h4>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    <li>Git & GitHub</li>
                    <li>VS Code</li>
                    <li>Figma (basics)</li>
                    <li>Vercel Deployment</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-blue-50 dark:from-orange-950/50 dark:to-blue-950/50 border-orange-200 dark:border-orange-800">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-orange-700 dark:text-orange-300 mb-2">Learning</h4>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    <li>AI/ML Basics</li>
                    <li>Three.js</li>
                    <li>Advanced React Patterns</li>
                    <li>System Design</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold mb-6">Skill Proficiency</h3>

            {SKILLS.map((skill) => (
              <motion.div key={skill.name} variants={item} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{skill.icon}</span>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{skill.level}%</span>
                </div>

                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      skill.category === "frontend"
                        ? "bg-gradient-to-r from-blue-500 to-violet-500"
                        : skill.category === "backend"
                          ? "bg-gradient-to-r from-violet-500 to-pink-500"
                          : skill.category === "tools"
                            ? "bg-gradient-to-r from-pink-500 to-orange-500"
                            : "bg-gradient-to-r from-orange-500 to-blue-500"
                    }`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

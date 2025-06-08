"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Eye } from "lucide-react"

interface Project {
  id: number
  name: string
  description: string
  html_url: string
  homepage?: string
  topics: string[]
  language: string
  featured?: boolean
  screenshots?: string[]
}

interface ProjectCard3DProps {
  project: Project
  onClick: () => void
}

export function ProjectCard3D({ project, onClick }: ProjectCard3DProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="h-full perspective-1000"
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="h-full relative preserve-3d"
        animate={{
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -5 : 0,
          z: isHovered ? 10 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card
          className={`h-full flex flex-col cursor-pointer relative overflow-hidden ${
            project.featured
              ? "border-blue-500/30 dark:border-blue-400/30 shadow-blue-500/10 dark:shadow-blue-400/5"
              : "border-slate-200 dark:border-slate-800"
          }`}
          onClick={onClick}
        >
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-pink-500/10 dark:from-blue-400/5 dark:via-violet-400/5 dark:to-pink-400/5 opacity-0"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Project Image */}
          <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
            <img
              src={`/placeholder.svg?height=200&width=400&text=${encodeURIComponent(project.name)}`}
              alt={`${project.name} preview`}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Eye className="w-8 h-8 text-white" />
            </div>
          </div>

          <CardHeader>
            <CardTitle className="flex items-start justify-between">
              <span className="text-lg">{project.name}</span>
              {project.featured && (
                <Badge className="bg-blue-500 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-700 text-xs">
                  Featured
                </Badge>
              )}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-grow">
            <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.topics.slice(0, 3).map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs"
                >
                  {topic}
                </Badge>
              ))}
              {project.topics.length > 3 && (
                <Badge variant="outline" className="text-slate-500 text-xs">
                  +{project.topics.length - 3}
                </Badge>
              )}
            </div>
            {project.language && (
              <div className="flex items-center gap-2">
                <div
                  className={`w-3 h-3 rounded-full ${
                    project.language === "TypeScript"
                      ? "bg-blue-500 dark:bg-blue-400"
                      : "bg-yellow-500 dark:bg-yellow-400"
                  }`}
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">{project.language}</span>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation()
                onClick()
              }}
            >
              Details
            </Button>
            <Button variant="outline" size="sm" className="flex-1" asChild onClick={(e) => e.stopPropagation()}>
              <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-1" />
                Code
              </a>
            </Button>
            {project.homepage && (
              <Button variant="default" size="sm" className="flex-1" asChild onClick={(e) => e.stopPropagation()}>
                <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Demo
                </a>
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  )
}

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Eye, Star, GitFork } from "lucide-react"
import { OptimizedProjectImage } from "./optimized-project-image"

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
  stats?: {
    stars: number
    forks: number
    language: string
  }
}

interface EnhancedProjectCard3DProps {
  project: Project
  onClick: () => void
}

export function EnhancedProjectCard3D({ project, onClick }: EnhancedProjectCard3DProps) {
  const [isHovered, setIsHovered] = useState(false)

  // Generate high-quality project images based on project type
  const getProjectImages = (project: Project): string[] => {
    const baseImages = [
      `https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80`, // Tech/coding
      `https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80`, // Analytics/dashboard
      `https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80`, // Mobile app
    ]

    // Project-specific images based on topics and name
    const projectSpecificImages: Record<string, string[]> = {
      EcoTrack: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Environmental dashboard
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Sustainability tech
      ],
      DevCollab: [
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Collaboration
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Team coding
      ],
      "BITS Portal": [
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // University
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Education portal
      ],
      SmartFinance: [
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Finance
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Financial charts
      ],
      CodeMentor: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Learning
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Code education
      ],
      "AI Study Buddy": [
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // AI
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Study
      ],
      CryptoTracker: [
        "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Cryptocurrency
        "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Trading
      ],
      HealthHub: [
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Health
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Fitness
      ],
      TravelPlanner: [
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Travel
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Planning
      ],
      MusicMixer: [
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Music production
        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Audio mixing
      ],
      RecipeRealm: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Cooking
        "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Recipe
      ],
      EventHorizon: [
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Events
        "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Management
      ],
      BookNook: [
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Books
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Reading
      ],
      WeatherWise: [
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Weather
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Climate
      ],
      TaskMaster: [
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Productivity
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80", // Task management
      ],
    }

    return projectSpecificImages[project.name] || baseImages
  }

  const projectImages = getProjectImages(project)
  const mainImage = projectImages[0]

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
          className={`h-full flex flex-col cursor-pointer relative overflow-hidden project-card ${
            project.featured
              ? "border-blue-500/30 dark:border-blue-400/30 shadow-blue-500/10 dark:shadow-blue-400/5"
              : "border-slate-200 dark:border-slate-800"
          }`}
          onClick={onClick}
          data-cursor="view"
        >
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-pink-500/10 dark:from-blue-400/5 dark:via-violet-400/5 dark:to-pink-400/5 opacity-0"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Project Image */}
          <div className="relative h-48 overflow-hidden">
            <OptimizedProjectImage
              src={mainImage}
              alt={`${project.name} preview`}
              className="w-full h-full"
              priority={project.featured}
            />

            {/* Hover overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Eye className="w-8 h-8 text-white" />
            </motion.div>

            {/* Project stats overlay */}
            {project.stats && (
              <div className="absolute top-2 right-2 flex gap-1">
                <div className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {project.stats.stars}
                </div>
                <div className="bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <GitFork className="w-3 h-3" />
                  {project.stats.forks}
                </div>
              </div>
            )}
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
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              asChild
              onClick={(e) => e.stopPropagation()}
              data-cursor="github"
            >
              <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-1" />
                Code
              </a>
            </Button>
            {project.homepage && (
              <Button
                variant="default"
                size="sm"
                className="flex-1"
                asChild
                onClick={(e) => e.stopPropagation()}
                data-cursor="link"
              >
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

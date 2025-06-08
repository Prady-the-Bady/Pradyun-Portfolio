"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, Loader2, Filter } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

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

const ALL_PROJECTS: Project[] = [
  {
    id: 1,
    name: "EcoTrack",
    description:
      "A comprehensive carbon footprint tracking application with AI-powered insights and sustainability recommendations",
    html_url: "https://github.com/Prady-the-Bady/ecotrack",
    homepage: "https://ecotrack.vercel.app",
    topics: ["nextjs", "tailwindcss", "ai", "sustainability", "typescript"],
    language: "TypeScript",
    featured: true,
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 2,
    name: "DevCollab",
    description: "Real-time collaborative coding platform with integrated video chat and project management features",
    html_url: "https://github.com/Prady-the-Bady/devcollab",
    homepage: "https://devcollab.vercel.app",
    topics: ["react", "socket.io", "webrtc", "collaboration", "javascript"],
    language: "JavaScript",
    featured: true,
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 3,
    name: "BITS Portal",
    description: "Modern redesign of the BITS Pilani Dubai Campus student portal with enhanced UX and mobile support",
    html_url: "https://github.com/Prady-the-Bady/bits-portal",
    homepage: "https://bits-portal.vercel.app",
    topics: ["nextjs", "tailwindcss", "education", "portal", "typescript"],
    language: "TypeScript",
    featured: true,
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 4,
    name: "SmartFinance",
    description: "Personal finance management app with expense tracking, budget planning, and investment insights",
    html_url: "https://github.com/Prady-the-Bady/smartfinance",
    homepage: "https://smartfinance.vercel.app",
    topics: ["nextjs", "prisma", "finance", "charts", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 5,
    name: "CodeMentor",
    description: "Interactive coding tutorial platform with gamification and progress tracking for beginners",
    html_url: "https://github.com/Prady-the-Bady/codementor",
    topics: ["react", "education", "gamification", "tutorials"],
    language: "JavaScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 6,
    name: "AI Study Buddy",
    description: "AI-powered study assistant that helps students with personalized learning paths and exam preparation",
    html_url: "https://github.com/Prady-the-Bady/ai-study-buddy",
    topics: ["react", "openai", "education", "ai", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 7,
    name: "CryptoTracker",
    description: "Cryptocurrency portfolio tracker with real-time price updates, alerts, and performance analytics",
    html_url: "https://github.com/Prady-the-Bady/cryptotracker",
    homepage: "https://cryptotracker-app.vercel.app",
    topics: ["react", "api", "cryptocurrency", "finance", "javascript"],
    language: "JavaScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 8,
    name: "HealthHub",
    description:
      "Health and fitness tracking application with workout plans, nutrition logging, and progress visualization",
    html_url: "https://github.com/Prady-the-Bady/healthhub",
    topics: ["react-native", "mobile", "health", "fitness", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 9,
    name: "TravelPlanner",
    description:
      "Travel itinerary planner with AI-suggested destinations, budget tracking, and collaborative trip planning",
    html_url: "https://github.com/Prady-the-Bady/travelplanner",
    homepage: "https://travel-planner-app.vercel.app",
    topics: ["nextjs", "maps", "travel", "ai", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 10,
    name: "MusicMixer",
    description: "Browser-based music production tool with beat sequencing, sample library, and audio effects",
    html_url: "https://github.com/Prady-the-Bady/musicmixer",
    topics: ["react", "web-audio", "music", "creative", "javascript"],
    language: "JavaScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 11,
    name: "RecipeRealm",
    description: "Recipe sharing platform with ingredient-based search, meal planning, and nutritional information",
    html_url: "https://github.com/Prady-the-Bady/reciperealm",
    homepage: "https://recipe-realm.vercel.app",
    topics: ["nextjs", "food", "community", "search", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 12,
    name: "EventHorizon",
    description: "Event management system with ticketing, attendee tracking, and real-time analytics dashboard",
    html_url: "https://github.com/Prady-the-Bady/eventhorizon",
    topics: ["react", "events", "management", "analytics", "javascript"],
    language: "JavaScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 13,
    name: "BookNook",
    description: "Digital bookshelf and reading tracker with book recommendations and reading statistics",
    html_url: "https://github.com/Prady-the-Bady/booknook",
    topics: ["react", "books", "reading", "recommendations", "javascript"],
    language: "JavaScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 14,
    name: "WeatherWise",
    description:
      "Advanced weather application with hyperlocal forecasts, historical data analysis, and climate insights",
    html_url: "https://github.com/Prady-the-Bady/weatherwise",
    homepage: "https://weather-wise-app.vercel.app",
    topics: ["nextjs", "weather", "api", "data-visualization", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
  {
    id: 15,
    name: "TaskMaster",
    description: "Productivity tool with task management, time tracking, and AI-powered prioritization suggestions",
    html_url: "https://github.com/Prady-the-Bady/taskmaster",
    topics: ["react", "productivity", "ai", "time-management", "typescript"],
    language: "TypeScript",
    screenshots: ["/placeholder.svg?height=400&width=600"],
  },
]

type FilterType = "all" | "featured" | "typescript" | "javascript"

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<FilterType>("all")
  const [showAll, setShowAll] = useState(false)

  // Debug logging
  console.log("ProjectsSection render:", {
    projectsLength: projects.length,
    showAll,
    filter,
    loading,
    error,
  })

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("Fetching projects...")
        // Simulate loading time
        await new Promise((resolve) => setTimeout(resolve, 500))
        setProjects(ALL_PROJECTS)
        console.log("Projects loaded:", ALL_PROJECTS.length)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching projects:", err)
        setError("Failed to fetch projects")
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  // Filter projects based on current filter
  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true
    if (filter === "featured") return project.featured
    if (filter === "typescript") return project.language === "TypeScript"
    if (filter === "javascript") return project.language === "JavaScript"
    return true
  })

  console.log("Filtered projects:", {
    originalCount: projects.length,
    filteredCount: filteredProjects.length,
    filter,
  })

  // Determine visible projects
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3)
  const hasMoreProjects = filteredProjects.length > 3

  console.log("Visible projects:", {
    visibleCount: visibleProjects.length,
    showAll,
    hasMoreProjects,
  })

  const openProjectModal = (project: Project) => {
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  const toggleShowAll = () => {
    console.log("Toggling showAll from", showAll, "to", !showAll)
    setShowAll(!showAll)
    // Reset filter when showing all projects
    if (!showAll) {
      setFilter("all")
    }
  }

  const handleFilterChange = (newFilter: FilterType) => {
    console.log("Changing filter from", filter, "to", newFilter)
    setFilter(newFilter)
  }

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

  if (loading) {
    return (
      <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto">
          <motion.h2
            className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            My Projects
          </motion.h2>
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500 dark:text-blue-400" />
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto">
          <motion.h2
            className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            My Projects
          </motion.h2>
          <div className="text-center text-red-500 py-10">{error}</div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        {/* Debug Info - Remove in production */}
        {process.env.NODE_ENV === "development" && (
          <div className="mb-4 p-4 bg-yellow-100 dark:bg-yellow-900 rounded-lg text-sm">
            <strong>Debug Info:</strong> Projects: {projects.length}, Filtered: {filteredProjects.length}, Visible:{" "}
            {visibleProjects.length}, ShowAll: {showAll.toString()}, Filter: {filter}
          </div>
        )}

        {/* Filters - only show when showing all projects */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              className="flex flex-wrap justify-center gap-2 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Button
                variant={filter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange("all")}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                All Projects ({ALL_PROJECTS.length})
              </Button>
              <Button
                variant={filter === "featured" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange("featured")}
              >
                Featured ({ALL_PROJECTS.filter((p) => p.featured).length})
              </Button>
              <Button
                variant={filter === "typescript" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange("typescript")}
              >
                TypeScript ({ALL_PROJECTS.filter((p) => p.language === "TypeScript").length})
              </Button>
              <Button
                variant={filter === "javascript" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange("javascript")}
              >
                JavaScript ({ALL_PROJECTS.filter((p) => p.language === "JavaScript").length})
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid */}
        <div className="min-h-[400px]">
          {" "}
          {/* Ensure minimum height to prevent layout shift */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${showAll}-${filter}`} // Force re-render when showAll or filter changes
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={container}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={`${project.id}-${showAll}-${filter}`} // Unique key to force re-render
                  variants={item}
                  layout
                  className="h-full"
                >
                  <Card
                    className={`h-full flex flex-col transition-all hover:shadow-lg hover:scale-105 cursor-pointer ${
                      project.featured
                        ? "border-blue-500/30 dark:border-blue-400/30 shadow-blue-500/10 dark:shadow-blue-400/5"
                        : "border-slate-200 dark:border-slate-800"
                    }`}
                    onClick={() => openProjectModal(project)}
                  >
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
                      <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm leading-relaxed">
                        {project.description}
                      </p>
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
                          openProjectModal(project)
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
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Show More/Less Button */}
        {hasMoreProjects && (
          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              onClick={toggleShowAll}
              variant="outline"
              size="lg"
              className="border-blue-500 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950"
            >
              {showAll ? `Show Less Projects` : `Show All Projects (${filteredProjects.length - 3} more projects)`}
            </Button>
          </motion.div>
        )}

        {/* No projects message */}
        {visibleProjects.length === 0 && !loading && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              No projects found for the current filter. Try selecting a different filter.
            </p>
            <Button
              onClick={() => handleFilterChange("all")}
              variant="outline"
              className="mt-4"
              disabled={filter === "all"}
            >
              Show All Projects
            </Button>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => closeProjectModal()}>
        {selectedProject && (
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedProject.name}
                {selectedProject.featured && <Badge className="bg-blue-500 dark:bg-blue-600">Featured</Badge>}
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed">{selectedProject.description}</DialogDescription>
            </DialogHeader>

            {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
              <div className="mt-4 rounded-md overflow-hidden">
                <img
                  src={selectedProject.screenshots[0] || "/placeholder.svg"}
                  alt={`${selectedProject.name} screenshot`}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            <div className="mt-4">
              <h4 className="font-semibold mb-2">Technologies Used</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.topics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>

              {selectedProject.language && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-semibold">Primary Language:</span>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        selectedProject.language === "TypeScript"
                          ? "bg-blue-500 dark:bg-blue-400"
                          : "bg-yellow-500 dark:bg-yellow-400"
                      }`}
                    />
                    <span>{selectedProject.language}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-4 mt-6">
                <Button asChild>
                  <a href={selectedProject.html_url} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
                {selectedProject.homepage && (
                  <Button variant="outline" asChild>
                    <a href={selectedProject.homepage} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}

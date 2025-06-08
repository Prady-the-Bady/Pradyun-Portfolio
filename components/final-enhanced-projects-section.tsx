"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, Loader2, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { EnhancedProjectCard3D } from "./enhanced-project-card-3d"
import { AnimatedFilterButton } from "./animated-filter-button"
import { ProjectImageGallery } from "./project-image-gallery"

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
  images?: Array<{
    src: string
    alt: string
    caption?: string
  }>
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
    stats: { stars: 124, forks: 23, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "EcoTrack Dashboard",
        caption: "Main dashboard showing carbon footprint analytics and environmental impact tracking",
      },
      {
        src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "EcoTrack AI Insights",
        caption: "AI-powered sustainability recommendations and personalized eco-friendly suggestions",
      },
      {
        src: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "EcoTrack Mobile View",
        caption: "Mobile-responsive design for tracking environmental impact on the go",
      },
    ],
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
    stats: { stars: 89, forks: 17, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "DevCollab Interface",
        caption: "Real-time collaborative coding environment",
      },
      {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "DevCollab Video Chat",
        caption: "Integrated video chat for seamless collaboration",
      },
    ],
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
    stats: { stars: 67, forks: 12, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "BITS Portal Dashboard",
        caption: "Modern student portal dashboard",
      },
      {
        src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "BITS Portal Mobile",
        caption: "Mobile-optimized interface for students",
      },
    ],
  },
  {
    id: 4,
    name: "SmartFinance",
    description: "Personal finance management app with expense tracking, budget planning, and investment insights",
    html_url: "https://github.com/Prady-the-Bady/smartfinance",
    homepage: "https://smartfinance.vercel.app",
    topics: ["nextjs", "prisma", "finance", "charts", "typescript"],
    language: "TypeScript",
    stats: { stars: 45, forks: 8, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "SmartFinance Dashboard",
        caption: "Financial overview and analytics dashboard",
      },
      {
        src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "SmartFinance Charts",
        caption: "Interactive financial charts and insights",
      },
    ],
  },
  {
    id: 5,
    name: "CodeMentor",
    description: "Interactive coding tutorial platform with gamification and progress tracking for beginners",
    html_url: "https://github.com/Prady-the-Bady/codementor",
    topics: ["react", "education", "gamification", "tutorials"],
    language: "JavaScript",
    stats: { stars: 78, forks: 15, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "CodeMentor Learning Interface",
        caption: "Interactive coding tutorials and exercises",
      },
      {
        src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "CodeMentor Progress Tracking",
        caption: "Gamified progress tracking system",
      },
    ],
  },
  {
    id: 6,
    name: "AI Study Buddy",
    description: "AI-powered study assistant that helps students with personalized learning paths and exam preparation",
    html_url: "https://github.com/Prady-the-Bady/ai-study-buddy",
    topics: ["react", "openai", "education", "ai", "typescript"],
    language: "TypeScript",
    stats: { stars: 156, forks: 31, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "AI Study Buddy Interface",
        caption: "AI-powered personalized learning assistant",
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "AI Study Buddy Study Plans",
        caption: "Customized study plans and progress tracking",
      },
    ],
  },
  {
    id: 7,
    name: "CryptoTracker",
    description: "Cryptocurrency portfolio tracker with real-time price updates, alerts, and performance analytics",
    html_url: "https://github.com/Prady-the-Bady/cryptotracker",
    homepage: "https://cryptotracker-app.vercel.app",
    topics: ["react", "api", "cryptocurrency", "finance", "javascript"],
    language: "JavaScript",
    stats: { stars: 92, forks: 19, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "CryptoTracker Portfolio",
        caption: "Real-time cryptocurrency portfolio tracking",
      },
      {
        src: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "CryptoTracker Analytics",
        caption: "Advanced trading analytics and insights",
      },
    ],
  },
  {
    id: 8,
    name: "HealthHub",
    description:
      "Health and fitness tracking application with workout plans, nutrition logging, and progress visualization",
    html_url: "https://github.com/Prady-the-Bady/healthhub",
    topics: ["react-native", "mobile", "health", "fitness", "typescript"],
    language: "TypeScript",
    stats: { stars: 73, forks: 14, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "HealthHub Dashboard",
        caption: "Comprehensive health and fitness tracking",
      },
      {
        src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "HealthHub Workouts",
        caption: "Personalized workout plans and tracking",
      },
    ],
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
    stats: { stars: 61, forks: 11, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "TravelPlanner Interface",
        caption: "AI-powered travel itinerary planning",
      },
      {
        src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "TravelPlanner Maps",
        caption: "Interactive maps and destination suggestions",
      },
    ],
  },
  {
    id: 10,
    name: "MusicMixer",
    description: "Browser-based music production tool with beat sequencing, sample library, and audio effects",
    html_url: "https://github.com/Prady-the-Bady/musicmixer",
    topics: ["react", "web-audio", "music", "creative", "javascript"],
    language: "JavaScript",
    stats: { stars: 134, forks: 28, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "MusicMixer Studio",
        caption: "Professional music production interface",
      },
      {
        src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "MusicMixer Controls",
        caption: "Advanced audio mixing and effects controls",
      },
    ],
  },
  {
    id: 11,
    name: "RecipeRealm",
    description: "Recipe sharing platform with ingredient-based search, meal planning, and nutritional information",
    html_url: "https://github.com/Prady-the-Bady/reciperealm",
    homepage: "https://recipe-realm.vercel.app",
    topics: ["nextjs", "food", "community", "search", "typescript"],
    language: "TypeScript",
    stats: { stars: 87, forks: 16, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "RecipeRealm Browse",
        caption: "Recipe discovery and browsing interface",
      },
      {
        src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "RecipeRealm Details",
        caption: "Detailed recipe view with nutritional information",
      },
    ],
  },
  {
    id: 12,
    name: "EventHorizon",
    description: "Event management system with ticketing, attendee tracking, and real-time analytics dashboard",
    html_url: "https://github.com/Prady-the-Bady/eventhorizon",
    topics: ["react", "events", "management", "analytics", "javascript"],
    language: "JavaScript",
    stats: { stars: 54, forks: 9, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "EventHorizon Dashboard",
        caption: "Event management and analytics dashboard",
      },
      {
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "EventHorizon Ticketing",
        caption: "Integrated ticketing and attendee management",
      },
    ],
  },
  {
    id: 13,
    name: "BookNook",
    description: "Digital bookshelf and reading tracker with book recommendations and reading statistics",
    html_url: "https://github.com/Prady-the-Bady/booknook",
    topics: ["react", "books", "reading", "recommendations", "javascript"],
    language: "JavaScript",
    stats: { stars: 76, forks: 13, language: "JavaScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "BookNook Library",
        caption: "Personal digital bookshelf and library",
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "BookNook Reading Stats",
        caption: "Reading progress and statistics tracking",
      },
    ],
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
    stats: { stars: 98, forks: 21, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "WeatherWise Forecast",
        caption: "Detailed weather forecasts and predictions",
      },
      {
        src: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "WeatherWise Analytics",
        caption: "Climate data analysis and historical trends",
      },
    ],
  },
  {
    id: 15,
    name: "TaskMaster",
    description: "Productivity tool with task management, time tracking, and AI-powered prioritization suggestions",
    html_url: "https://github.com/Prady-the-Bady/taskmaster",
    topics: ["react", "productivity", "ai", "time-management", "typescript"],
    language: "TypeScript",
    stats: { stars: 112, forks: 24, language: "TypeScript" },
    images: [
      {
        src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "TaskMaster Dashboard",
        caption: "AI-powered task management and prioritization",
      },
      {
        src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        alt: "TaskMaster Analytics",
        caption: "Productivity analytics and time tracking",
      },
    ],
  },
]

type FilterType = "all" | "featured" | "typescript" | "javascript"

export function FinalEnhancedProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<FilterType>("all")
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Simulate loading time
        await new Promise((resolve) => setTimeout(resolve, 500))
        setProjects(ALL_PROJECTS)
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

  // Determine visible projects
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3)
  const hasMoreProjects = filteredProjects.length > 3

  const openProjectModal = (project: Project) => {
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  const toggleShowAll = () => {
    setShowAll(!showAll)
    // Reset filter when showing all projects
    if (!showAll) {
      setFilter("all")
    }
  }

  const handleFilterChange = (newFilter: FilterType) => {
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
              <AnimatedFilterButton
                active={filter === "all"}
                onClick={() => handleFilterChange("all")}
                count={ALL_PROJECTS.length}
              >
                <Filter className="w-4 h-4 mr-2" />
                All Projects
              </AnimatedFilterButton>
              <AnimatedFilterButton
                active={filter === "featured"}
                onClick={() => handleFilterChange("featured")}
                count={ALL_PROJECTS.filter((p) => p.featured).length}
              >
                Featured
              </AnimatedFilterButton>
              <AnimatedFilterButton
                active={filter === "typescript"}
                onClick={() => handleFilterChange("typescript")}
                count={ALL_PROJECTS.filter((p) => p.language === "TypeScript").length}
              >
                TypeScript
              </AnimatedFilterButton>
              <AnimatedFilterButton
                active={filter === "javascript"}
                onClick={() => handleFilterChange("javascript")}
                count={ALL_PROJECTS.filter((p) => p.language === "JavaScript").length}
              >
                JavaScript
              </AnimatedFilterButton>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${showAll}-${filter}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={container}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              {visibleProjects.map((project, index) => (
                <motion.div key={`${project.id}-${showAll}-${filter}`} variants={item} layout className="h-full">
                  <EnhancedProjectCard3D project={project} onClick={() => openProjectModal(project)} />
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

      {/* Enhanced Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => closeProjectModal()}>
        {selectedProject && (
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-2xl">
                {selectedProject.name}
                {selectedProject.featured && <Badge className="bg-blue-500 dark:bg-blue-600">Featured</Badge>}
                {selectedProject.stats && (
                  <div className="flex gap-2 ml-auto">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Github className="w-3 h-3" />
                      {selectedProject.stats.stars} stars
                    </Badge>
                    <Badge variant="outline">{selectedProject.stats.forks} forks</Badge>
                  </div>
                )}
              </DialogTitle>
              <DialogDescription className="text-base leading-relaxed">{selectedProject.description}</DialogDescription>
            </DialogHeader>

            {/* Project Image Gallery */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="mt-6">
                <ProjectImageGallery images={selectedProject.images} projectName={selectedProject.name} />
              </div>
            )}

            <div className="mt-6 space-y-6">
              {/* Technologies Used */}
              <div>
                <h4 className="font-semibold mb-3 text-lg">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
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
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Project Details</h4>
                  <div className="space-y-2 text-sm">
                    {selectedProject.language && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Primary Language:</span>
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
                    {selectedProject.stats && (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">GitHub Stars:</span>
                          <span>{selectedProject.stats.stars}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Forks:</span>
                          <span>{selectedProject.stats.forks}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-400">
                    {selectedProject.name === "EcoTrack" && (
                      <>
                        <li>• AI-powered carbon footprint analysis</li>
                        <li>• Personalized sustainability recommendations</li>
                        <li>• Real-time environmental impact tracking</li>
                        <li>• Community challenges and leaderboards</li>
                      </>
                    )}
                    {selectedProject.name === "DevCollab" && (
                      <>
                        <li>• Real-time collaborative code editing</li>
                        <li>• Integrated video chat and screen sharing</li>
                        <li>• Project management and task tracking</li>
                        <li>• Version control integration</li>
                      </>
                    )}
                    {selectedProject.name === "BITS Portal" && (
                      <>
                        <li>• Modern, responsive design</li>
                        <li>• Enhanced student dashboard</li>
                        <li>• Mobile-optimized interface</li>
                        <li>• Improved navigation and UX</li>
                      </>
                    )}
                    {!["EcoTrack", "DevCollab", "BITS Portal"].includes(selectedProject.name) && (
                      <>
                        <li>• Modern, responsive design</li>
                        <li>• Intuitive user interface</li>
                        <li>• Cross-platform compatibility</li>
                        <li>• Performance optimized</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button asChild data-cursor="github">
                  <a href={selectedProject.html_url} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
                {selectedProject.homepage && (
                  <Button variant="outline" asChild data-cursor="link">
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

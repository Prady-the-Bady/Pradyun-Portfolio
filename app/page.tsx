import { Navigation } from "@/components/navigation"
import { EnhancedHeroSection } from "@/components/enhanced-hero-section"
import { AboutSection } from "@/components/about-section"
import { FinalEnhancedProjectsSection } from "@/components/final-enhanced-projects-section"
import { EnhancedSkillsSection } from "@/components/enhanced-skills-section"
import { EnhancedContactSection } from "@/components/enhanced-contact-section"
import { EasterEgg } from "@/components/easter-egg"
import { GitHubGraph } from "@/components/github-graph"
import { Timeline } from "@/components/timeline"
import { Footer } from "@/components/footer"
import { AIChat } from "@/components/ai-chat"
import { FloatingActionButton } from "@/components/floating-action-button"
import { BlogSection } from "@/components/blog-section"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <EnhancedHeroSection />
      <AboutSection />
      <FinalEnhancedProjectsSection />
      <EnhancedSkillsSection />
      <BlogSection />
      <GitHubGraph />
      <Timeline />
      <EnhancedContactSection />
      <Footer />
      <EasterEgg />
      <AIChat />
      <FloatingActionButton />
    </main>
  )
}

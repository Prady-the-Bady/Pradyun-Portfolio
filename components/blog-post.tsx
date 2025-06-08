"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Share2, Heart, MessageCircle, ArrowLeft } from "lucide-react"
import { SocialShare } from "@/components/social-share"
import { CommentSection } from "@/components/comment-section"
import Link from "next/link"

interface BlogPostProps {
  id: string
}

// This would typically come from an API or database
const getBlogPost = (id: string) => ({
  id,
  title: "Building EcoTrack: A Journey into Sustainable Development",
  content: `
    <h2>Introduction</h2>
    <p>When I first conceived the idea for EcoTrack, I was driven by a simple yet powerful question: How can technology help individuals and organizations make more environmentally conscious decisions? This question led me on a fascinating journey of building a comprehensive carbon footprint tracking application.</p>
    
    <h2>The Challenge</h2>
    <p>Creating EcoTrack presented several unique challenges:</p>
    <ul>
      <li>Accurate carbon footprint calculations across different activities</li>
      <li>User-friendly interface for complex environmental data</li>
      <li>Real-time tracking and analytics</li>
      <li>Integration with various data sources</li>
    </ul>
    
    <h2>Technical Implementation</h2>
    <p>I chose React and Node.js as the core technologies for several reasons:</p>
    <ul>
      <li><strong>React:</strong> Provided the flexibility needed for complex data visualizations</li>
      <li><strong>Node.js:</strong> Enabled efficient handling of real-time data processing</li>
      <li><strong>MongoDB:</strong> Perfect for storing diverse environmental data</li>
      <li><strong>Chart.js:</strong> Essential for creating meaningful environmental analytics</li>
    </ul>
    
    <h2>Key Features</h2>
    <p>EcoTrack includes several innovative features:</p>
    <ul>
      <li>Personal carbon footprint dashboard</li>
      <li>Activity tracking with automatic calculations</li>
      <li>Goal setting and progress monitoring</li>
      <li>Community challenges and leaderboards</li>
      <li>Educational resources and tips</li>
    </ul>
    
    <h2>Lessons Learned</h2>
    <p>Building EcoTrack taught me valuable lessons about:</p>
    <ul>
      <li>The importance of accurate data sources in environmental applications</li>
      <li>User experience design for complex data</li>
      <li>Performance optimization for real-time applications</li>
      <li>The power of community features in driving user engagement</li>
    </ul>
    
    <h2>Future Enhancements</h2>
    <p>I'm continuously working on improving EcoTrack with features like:</p>
    <ul>
      <li>AI-powered recommendations</li>
      <li>Integration with IoT devices</li>
      <li>Corporate sustainability dashboards</li>
      <li>Mobile app development</li>
    </ul>
    
    <h2>Conclusion</h2>
    <p>EcoTrack represents more than just a technical project—it's a step toward using technology for positive environmental impact. The journey of building it has been incredibly rewarding, and I'm excited to continue developing solutions that make sustainability accessible to everyone.</p>
  `,
  author: "Pradyun Kumar",
  date: "2024-01-15",
  readTime: "8 min read",
  tags: ["React", "Node.js", "Sustainability", "Full-Stack"],
  category: "Project Deep Dive",
  image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&h=600&fit=crop",
  likes: 42,
  comments: 8,
})

export function BlogPost({ id }: BlogPostProps) {
  const post = getBlogPost(id)
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikes((prev) => (liked ? prev - 1 : prev + 1))
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-20">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {/* Back Button */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/#blog">
            <Button variant="ghost" className="group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Button>
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="relative overflow-hidden rounded-lg mb-6">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-64 md:h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <Badge className="mb-4">{post.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{post.title}</h1>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/images/pradyun-profile.jpg" />
                    <AvatarFallback>PK</AvatarFallback>
                  </Avatar>
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-8">
                <div
                  className="prose prose-slate dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Engagement */}
                <div className="flex items-center justify-between mt-8 pt-8 border-t">
                  <div className="flex items-center gap-4">
                    <Button
                      variant={liked ? "default" : "outline"}
                      size="sm"
                      onClick={handleLike}
                      className="flex items-center gap-2"
                    >
                      <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                      {likes}
                    </Button>
                    <div className="flex items-center gap-2 text-slate-500">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments} comments
                    </div>
                  </div>
                  <SocialShare
                    url={`${typeof window !== "undefined" ? window.location.origin : ""}/blog/${post.id}`}
                    title={post.title}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Author Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">About the Author</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar>
                      <AvatarImage src="/images/pradyun-profile.jpg" />
                      <AvatarFallback>PK</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">Pradyun Kumar</h4>
                      <p className="text-sm text-slate-500">Full-Stack Developer</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Computer Science student at BITS Pilani Dubai, passionate about building innovative solutions and
                    sustainable technology.
                  </p>
                </CardContent>
              </Card>

              {/* Share Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Share2 className="w-5 h-5" />
                    Share Article
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SocialShare
                    url={`${typeof window !== "undefined" ? window.location.origin : ""}/blog/${post.id}`}
                    title={post.title}
                    vertical
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <CommentSection postId={post.id} />
        </motion.div>
      </div>
    </div>
  )
}

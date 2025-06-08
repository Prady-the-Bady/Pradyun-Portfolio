"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { MessageCircle, Send, Heart, Reply, Flag } from "lucide-react"

interface Comment {
  id: string
  author: string
  email: string
  content: string
  date: string
  likes: number
  replies: Comment[]
  avatar?: string
}

interface CommentSectionProps {
  postId: string
}

// Mock data - in a real app, this would come from an API
const mockComments: Comment[] = [
  {
    id: "1",
    author: "Sarah Johnson",
    email: "sarah@example.com",
    content:
      "This is such an insightful article! I've been looking for ways to track my carbon footprint, and EcoTrack sounds like exactly what I need. The technical implementation details are really helpful too.",
    date: "2024-01-16T10:30:00Z",
    likes: 5,
    replies: [
      {
        id: "1-1",
        author: "Pradyun Kumar",
        email: "pradyun@example.com",
        content:
          "Thank you so much, Sarah! I'm glad you found it helpful. Feel free to reach out if you have any questions about implementing similar features.",
        date: "2024-01-16T14:20:00Z",
        likes: 2,
        replies: [],
        avatar: "/images/pradyun-profile.jpg",
      },
    ],
  },
  {
    id: "2",
    author: "Alex Chen",
    email: "alex@example.com",
    content:
      "Great work on the project! I'm curious about the accuracy of the carbon footprint calculations. What data sources did you use for the emission factors?",
    date: "2024-01-16T15:45:00Z",
    likes: 3,
    replies: [],
  },
  {
    id: "3",
    author: "Maria Rodriguez",
    email: "maria@example.com",
    content:
      "Love the focus on sustainability! As someone working in environmental consulting, I appreciate developers who consider the environmental impact of their solutions. Keep up the great work!",
    date: "2024-01-17T09:15:00Z",
    likes: 7,
    replies: [],
  },
]

export function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(mockComments)
  const [newComment, setNewComment] = useState({ name: "", email: "", content: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const { toast } = useToast()

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.name || !newComment.email || !newComment.content) return

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const comment: Comment = {
        id: Date.now().toString(),
        author: newComment.name,
        email: newComment.email,
        content: newComment.content,
        date: new Date().toISOString(),
        likes: 0,
        replies: [],
      }

      setComments((prev) => [comment, ...prev])
      setNewComment({ name: "", email: "", content: "" })

      toast({
        title: "Comment posted!",
        description: "Your comment has been added successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post comment. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubmitReply = async (parentId: string) => {
    if (!replyContent.trim()) return

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const reply: Comment = {
        id: `${parentId}-${Date.now()}`,
        author: "Anonymous User",
        email: "user@example.com",
        content: replyContent,
        date: new Date().toISOString(),
        likes: 0,
        replies: [],
      }

      setComments((prev) =>
        prev.map((comment) =>
          comment.id === parentId ? { ...comment, replies: [...comment.replies, reply] } : comment,
        ),
      )

      setReplyContent("")
      setReplyingTo(null)

      toast({
        title: "Reply posted!",
        description: "Your reply has been added successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post reply. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleLikeComment = (commentId: string, isReply = false, parentId?: string) => {
    if (isReply && parentId) {
      setComments((prev) =>
        prev.map((comment) =>
          comment.id === parentId
            ? {
                ...comment,
                replies: comment.replies.map((reply) =>
                  reply.id === commentId ? { ...reply, likes: reply.likes + 1 } : reply,
                ),
              }
            : comment,
        ),
      )
    } else {
      setComments((prev) =>
        prev.map((comment) => (comment.id === commentId ? { ...comment, likes: comment.likes + 1 } : comment)),
      )
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + " at " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Comments ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Comment Form */}
        <motion.form
          onSubmit={handleSubmitComment}
          className="space-y-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h4 className="font-semibold">Leave a Comment</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="comment-name">Name *</Label>
              <Input
                id="comment-name"
                value={newComment.name}
                onChange={(e) => setNewComment((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment-email">Email *</Label>
              <Input
                id="comment-email"
                type="email"
                value={newComment.email}
                onChange={(e) => setNewComment((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="comment-content">Comment *</Label>
            <Textarea
              id="comment-content"
              value={newComment.content}
              onChange={(e) => setNewComment((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="Share your thoughts..."
              rows={4}
              required
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="flex items-center gap-2">
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            {isSubmitting ? "Posting..." : "Post Comment"}
          </Button>
        </motion.form>

        {/* Comments List */}
        <div className="space-y-6">
          <AnimatePresence>
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Main Comment */}
                <div className="flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-lg border">
                  <Avatar>
                    <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{getInitials(comment.author)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold">{comment.author}</h5>
                        <p className="text-sm text-slate-500">{formatDate(comment.date)}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Flag className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{comment.content}</p>
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLikeComment(comment.id)}
                        className="flex items-center gap-1"
                      >
                        <Heart className="w-4 h-4" />
                        {comment.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="flex items-center gap-1"
                      >
                        <Reply className="w-4 h-4" />
                        Reply
                      </Button>
                    </div>

                    {/* Reply Form */}
                    <AnimatePresence>
                      {replyingTo === comment.id && (
                        <motion.div
                          className="mt-4 space-y-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder="Write a reply..."
                            rows={3}
                          />
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleSubmitReply(comment.id)}
                              disabled={!replyContent.trim()}
                            >
                              Reply
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setReplyingTo(null)
                                setReplyContent("")
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className="ml-12 space-y-4">
                    {comment.replies.map((reply) => (
                      <motion.div
                        key={reply.id}
                        className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={reply.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">{getInitials(reply.author)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <h6 className="font-semibold text-sm">{reply.author}</h6>
                              <p className="text-xs text-slate-500">{formatDate(reply.date)}</p>
                            </div>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-300">{reply.content}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLikeComment(reply.id, true, comment.id)}
                            className="flex items-center gap-1 text-xs"
                          >
                            <Heart className="w-3 h-3" />
                            {reply.likes}
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {comments.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No comments yet. Be the first to share your thoughts!</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

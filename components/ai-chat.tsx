"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Send, X, Bot, User, Zap, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
  source?: "groq" | "fallback" | "smart-fallback" | "error-fallback"
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm Pradyun, and I'm excited to chat with you! Ask me anything about my background, skills, projects, or experience!",
      role: "assistant",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [lastResponseSource, setLastResponseSource] = useState<
    "groq" | "fallback" | "smart-fallback" | "error-fallback" | "unknown"
  >("unknown")

  const generateResponse = async (
    userMessage: string,
  ): Promise<{ message: string; source: "groq" | "fallback" | "smart-fallback" | "error-fallback" }> => {
    try {
      console.log("Attempting to call primary API...")

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        console.log("Primary API successful:", data.source)
        return {
          message: data.message || "I'm having trouble responding right now. Please try again!",
          source: data.source || "fallback",
        }
      } else {
        throw new Error(`Primary API failed with status ${response.status}`)
      }
    } catch (error) {
      console.error("Primary API failed, trying simple API:", error)

      try {
        const response = await fetch("/api/chat-simple", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        })

        if (response.ok) {
          const data = await response.json()
          console.log("Simple API successful")
          return {
            message: data.message,
            source: "smart-fallback",
          }
        } else {
          throw new Error("Simple API also failed")
        }
      } catch (simpleError) {
        console.error("Both APIs failed:", simpleError)

        // Final client-side fallback
        const clientFallbacks = {
          skills: "I'm skilled in React, Next.js, TypeScript, JavaScript, and modern web technologies!",
          projects: "I've built 15+ projects including EcoTrack, DevCollab, and BITS Portal redesign.",
          education: "I'm studying Computer Science at BITS Pilani Dubai Campus.",
          default: "I'm having technical difficulties, but I'm here to help! Ask me about my projects or skills.",
        }

        const message = userMessage.toLowerCase()
        let responseMessage = clientFallbacks.default

        if (message.includes("skill") || message.includes("tech")) {
          responseMessage = clientFallbacks.skills
        } else if (message.includes("project") || message.includes("work")) {
          responseMessage = clientFallbacks.projects
        } else if (message.includes("education") || message.includes("study")) {
          responseMessage = clientFallbacks.education
        }

        return {
          message: responseMessage,
          source: "error-fallback",
        }
      }
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const { message, source } = await generateResponse(input)
      setLastResponseSource(source)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: message,
        role: "assistant",
        timestamp: new Date(),
        source: source,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error in handleSend:", error)
      setLastResponseSource("error-fallback")

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          "I'm experiencing some technical difficulties. Feel free to explore the portfolio or contact me directly!",
        role: "assistant",
        timestamp: new Date(),
        source: "error-fallback",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickQuestions = [
    "What are your main skills?",
    "Tell me about your projects",
    "What's your experience?",
    "Where do you study?",
  ]

  const getStatusBadge = () => {
    switch (lastResponseSource) {
      case "groq":
        return (
          <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded-full flex items-center gap-1">
            <Zap className="w-3 h-3" />
            Groq AI
          </span>
        )
      case "fallback":
        return (
          <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full flex items-center gap-1">
            <Brain className="w-3 h-3" />
            Smart Mode
          </span>
        )
      case "smart-fallback":
        return (
          <span className="text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full flex items-center gap-1">
            <Bot className="w-3 h-3" />
            Local AI
          </span>
        )
      case "error-fallback":
        return (
          <span className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 px-2 py-1 rounded-full flex items-center gap-1">
            <Bot className="w-3 h-3" />
            Offline Mode
          </span>
        )
      default:
        return null
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 2 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="icon"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-lg hover:shadow-xl transition-all duration-300"
          aria-label={isOpen ? "Close Chat with Pradyun" : "Chat with Pradyun"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[calc(100vw-3rem)]"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="shadow-2xl border-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bot className="w-5 h-5 text-blue-500" />
                  Chat with Pradyun
                  <div className="flex items-center gap-1 ml-auto">{getStatusBadge()}</div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Messages */}
                <div className="h-64 overflow-y-auto space-y-3 pr-2">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex gap-2 max-w-[80%] ${
                          message.role === "user" ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === "user"
                              ? "bg-blue-500 text-white"
                              : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {message.role === "user" ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                        </div>
                        <div
                          className={`px-3 py-2 rounded-lg text-sm ${
                            message.role === "user"
                              ? "bg-blue-500 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-2 justify-start">
                      <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                        <Bot className="w-3 h-3 text-slate-600 dark:text-slate-300" />
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                          <div
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          />
                          <div
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask Pradyun about his skills, projects..."
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button onClick={handleSend} size="icon" disabled={isLoading || !input.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                {/* Quick Questions */}
                <div className="grid grid-cols-2 gap-1">
                  {quickQuestions.map((question) => (
                    <Button
                      key={question}
                      variant="outline"
                      size="sm"
                      className="text-xs h-8 p-2"
                      onClick={() => setInput(question)}
                      disabled={isLoading}
                    >
                      {question.split(" ").slice(0, 3).join(" ")}...
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

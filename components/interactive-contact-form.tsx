"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Send, Check, AlertCircle } from "lucide-react"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function InteractiveContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const { toast } = useToast()

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case "name":
        return value.length < 2 ? "Name must be at least 2 characters" : undefined
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return !emailRegex.test(value) ? "Please enter a valid email address" : undefined
      case "subject":
        return value.length < 3 ? "Subject must be at least 3 characters" : undefined
      case "message":
        return value.length < 10 ? "Message must be at least 10 characters" : undefined
      default:
        return undefined
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    const error = validateField(name as keyof FormData, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const newErrors: FormErrors = {}
    let isValid = true

    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key as keyof FormData, value)
      if (error) {
        newErrors[key as keyof FormData] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    if (!isValid) return

    setIsSubmitting(true)
    setFormState("submitting")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setFormState("success")
      toast({
        title: "Message sent successfully!",
        description: "Thanks for reaching out. I'll get back to you within 24 hours.",
      })

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
      setErrors({})
    } catch (error) {
      setFormState("error")
      toast({
        title: "Something went wrong",
        description: "Your message couldn't be sent. Please try again or contact me directly.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setFormState("idle"), 3000)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="flex items-center gap-1">
            Name *{errors.name && <span className="text-xs text-red-500 ml-1">{errors.name}</span>}
          </Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className={errors.name ? "border-red-500 focus:ring-red-500" : ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="flex items-center gap-1">
            Email *{errors.email && <span className="text-xs text-red-500 ml-1">{errors.email}</span>}
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your.email@example.com"
            className={errors.email ? "border-red-500 focus:ring-red-500" : ""}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject" className="flex items-center gap-1">
          Subject *{errors.subject && <span className="text-xs text-red-500 ml-1">{errors.subject}</span>}
        </Label>
        <Input
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          placeholder="What's this about?"
          className={errors.subject ? "border-red-500 focus:ring-red-500" : ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="flex items-center gap-1">
          Message *{errors.message && <span className="text-xs text-red-500 ml-1">{errors.message}</span>}
        </Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Tell me about your project, idea, or just say hello!"
          rows={6}
          className={errors.message ? "border-red-500 focus:ring-red-500" : ""}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className={`w-full relative overflow-hidden transition-all duration-300 ${
          formState === "success"
            ? "bg-green-600 hover:bg-green-700"
            : formState === "error"
              ? "bg-red-600 hover:bg-red-700"
              : "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
        }`}
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: formState === "submitting" ? 1 : 0 }}
          exit={{ opacity: 0 }}
        >
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </motion.div>

        <motion.div
          className="flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: formState === "submitting" ? 0 : 1 }}
        >
          {formState === "success" ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              Sent Successfully!
            </>
          ) : formState === "error" ? (
            <>
              <AlertCircle className="w-5 h-5 mr-2" />
              Failed to Send
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Send Message
            </>
          )}
        </motion.div>
      </Button>
    </motion.form>
  )
}

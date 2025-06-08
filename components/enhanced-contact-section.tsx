"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Mail, Phone, MapPin, Send, Clock, Shield, CheckCircle, AlertCircle } from "lucide-react"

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
  recaptcha?: string
}

// Mock reCAPTCHA component for demonstration
const MockRecaptcha = ({ onVerify }: { onVerify: (token: string) => void }) => {
  const [verified, setVerified] = useState(false)

  const handleVerify = () => {
    setVerified(true)
    onVerify("mock-recaptcha-token")
  }

  return (
    <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-4 text-center">
      {!verified ? (
        <Button onClick={handleVerify} variant="outline" className="flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Verify you're human (Demo)
        </Button>
      ) : (
        <div className="flex items-center justify-center gap-2 text-green-600">
          <CheckCircle className="w-5 h-5" />
          <span>Verified successfully!</span>
        </div>
      )}
    </div>
  )
}

export function EnhancedContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const [contactEmail, setContactEmail] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    // Set email based on time of day
    const hour = new Date().getHours()
    const isDaytime = hour >= 6 && hour < 18

    setContactEmail(isDaytime ? "f20240323@dubai.bits-pilani.ac.in" : "pradyun4kumar4sinha4@gmail.com")
  }, [])

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (value.length < 2) return "Name must be at least 2 characters"
        if (value.length > 50) return "Name must be less than 50 characters"
        if (!/^[a-zA-Z\s]+$/.test(value)) return "Name can only contain letters and spaces"
        return undefined
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return "Please enter a valid email address"
        return undefined
      case "subject":
        if (value.length < 3) return "Subject must be at least 3 characters"
        if (value.length > 100) return "Subject must be less than 100 characters"
        return undefined
      case "message":
        if (value.length < 10) return "Message must be at least 10 characters"
        if (value.length > 1000) return "Message must be less than 1000 characters"
        return undefined
      default:
        return undefined
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Real-time validation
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

    // Check reCAPTCHA
    if (!recaptchaToken) {
      newErrors.recaptcha = "Please complete the reCAPTCHA verification"
      isValid = false
    }

    setErrors(newErrors)
    if (!isValid) return

    setIsSubmitting(true)
    setFormState("submitting")

    try {
      // Simulate secure API call with form data and reCAPTCHA token
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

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
      setRecaptchaToken(null)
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: contactEmail,
      href: `mailto:${contactEmail}`,
      description:
        new Date().getHours() >= 6 && new Date().getHours() < 18 ? "University Email (Day)" : "Personal Email (Night)",
    },
    {
      icon: Phone,
      label: "Phone (UAE)",
      value: "+971 582058414",
      href: "tel:+971582058414",
      description: "WhatsApp Available",
    },
    {
      icon: Phone,
      label: "Phone (India)",
      value: "+91 9686312610",
      href: "tel:+919686312610",
      description: "Alternative Number",
    },
    {
      icon: MapPin,
      label: "Locations",
      value: "Dubai, UAE & Bangalore, India",
      description: "BITS Pilani Dubai Campus / Home",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                  I'm always excited to connect with fellow developers, potential collaborators, or anyone interested in
                  tech. Feel free to reach out through any of the channels below!
                </p>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.label}
                      className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <info.icon className="w-5 h-5 text-blue-500 dark:text-blue-400 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-medium">{info.label}</div>
                        {info.href ? (
                          <a href={info.href} className="text-blue-600 dark:text-blue-400 hover:underline">
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-slate-700 dark:text-slate-300">{info.value}</div>
                        )}
                        <div className="text-sm text-slate-500 dark:text-slate-400">{info.description}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-blue-700 dark:text-blue-300">Response Time</span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    I typically respond within 24 hours. For urgent matters, please call or WhatsApp.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Send me a secure message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center gap-1">
                        Name *
                        {errors.name && (
                          <span className="text-xs text-red-500 ml-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </span>
                        )}
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className={errors.name ? "border-red-500 focus:ring-red-500" : ""}
                        maxLength={50}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-1">
                        Email *
                        {errors.email && (
                          <span className="text-xs text-red-500 ml-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </span>
                        )}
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
                      Subject *
                      {errors.subject && (
                        <span className="text-xs text-red-500 ml-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.subject}
                        </span>
                      )}
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What's this about?"
                      className={errors.subject ? "border-red-500 focus:ring-red-500" : ""}
                      maxLength={100}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="flex items-center gap-1">
                      Message *<span className="text-xs text-slate-500">({formData.message.length}/1000)</span>
                      {errors.message && (
                        <span className="text-xs text-red-500 ml-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </span>
                      )}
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
                      maxLength={1000}
                    />
                  </div>

                  {/* reCAPTCHA */}
                  <div className="space-y-2">
                    <Label>Security Verification *</Label>
                    <MockRecaptcha onVerify={setRecaptchaToken} />
                    {errors.recaptcha && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.recaptcha}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !recaptchaToken}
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
                          <CheckCircle className="w-5 h-5 mr-2" />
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
                          Send Secure Message
                        </>
                      )}
                    </motion.div>
                  </Button>

                  <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    <Shield className="w-3 h-3 inline mr-1" />
                    Your message is encrypted and securely transmitted
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

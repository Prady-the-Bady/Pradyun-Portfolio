import { type NextRequest, NextResponse } from "next/server"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  recaptchaToken: string
  timestamp: string
  userAgent: string
}

// Mock function to verify reCAPTCHA token
async function verifyRecaptcha(token: string): Promise<boolean> {
  // In a real implementation, you would verify the token with Google's reCAPTCHA API
  // For demo purposes, we'll accept any non-empty token
  return token && token.length > 0
}

// Mock function to send email
async function sendEmail(data: ContactFormData): Promise<boolean> {
  // In a real implementation, you would use a service like SendGrid, Nodemailer, etc.
  console.log("Sending email with data:", {
    to: "pradyun@example.com",
    from: data.email,
    subject: `Portfolio Contact: ${data.subject}`,
    message: data.message,
    senderName: data.name,
  })

  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return true
}

// Rate limiting storage (in production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000 // 15 minutes
  const maxRequests = 5 // Max 5 requests per 15 minutes

  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.ip || request.headers.get("x-forwarded-for") || "unknown"

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 })
    }

    const body: ContactFormData = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.subject || !body.message || !body.recaptchaToken) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate field lengths
    if (body.name.length > 50 || body.subject.length > 100 || body.message.length > 1000) {
      return NextResponse.json({ error: "Field length exceeds maximum allowed" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Verify reCAPTCHA
    const isRecaptchaValid = await verifyRecaptcha(body.recaptchaToken)
    if (!isRecaptchaValid) {
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 })
    }

    // Check for spam patterns
    const spamKeywords = ["viagra", "casino", "lottery", "winner", "congratulations"]
    const messageContent = (body.subject + " " + body.message).toLowerCase()
    const hasSpam = spamKeywords.some((keyword) => messageContent.includes(keyword))

    if (hasSpam) {
      return NextResponse.json({ error: "Message flagged as potential spam" }, { status: 400 })
    }

    // Send email
    const emailSent = await sendEmail(body)

    if (!emailSent) {
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }

    // Log successful submission (in production, use proper logging)
    console.log(`Contact form submission from ${body.email} at ${body.timestamp}`)

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

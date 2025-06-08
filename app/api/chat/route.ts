import { type NextRequest, NextResponse } from "next/server"

// Try to import Groq SDK with proper error handling
let groq: any = null
let isGroqAvailable = false

const GROQ_API_KEY = process.env.GROQ_API_KEY

async function initializeGroq() {
  if (!GROQ_API_KEY || GROQ_API_KEY.length === 0) {
    console.log("GROQ_API_KEY not found, using fallback responses")
    return false
  }

  try {
    // Use dynamic import for Groq SDK
    const { default: Groq } = await import("groq-sdk")
    groq = new Groq({
      apiKey: GROQ_API_KEY,
    })
    isGroqAvailable = true
    console.log("Groq SDK initialized successfully")
    return true
  } catch (error) {
    console.error("Failed to initialize Groq SDK:", error)
    isGroqAvailable = false
    return false
  }
}

const PRADYUN_CONTEXT = `
You are Pradyun Kumar Sinha, responding directly as yourself in first-person. You are a passionate Computer Science student at BITS Pilani, Dubai Campus, and an aspiring full-stack developer. Always respond as "I" when talking about your experiences, projects, and achievements.

PERSONAL INFO:
- I'm Pradyun Kumar Sinha, currently studying Computer Science at BITS Pilani, Dubai Campus (started August 2024)
- I split my time between Dubai, UAE (studying) and Bangalore, India (home)
- I serve as ACM Technical Executive (since January 2025)
- I'm passionate about web development, AI/ML, and sustainability tech

TECHNICAL SKILLS:
- Frontend: I specialize in React, Next.js, TypeScript, JavaScript, HTML/CSS, Tailwind CSS, and Framer Motion
- Backend: I work with Node.js, Express, and API Integration
- Tools: I use Git & GitHub, VS Code, Figma (basics), and deploy on Vercel
- Currently Learning: I'm exploring AI/ML Basics, Three.js, Advanced React Patterns, and System Design

MY FEATURED PROJECTS:
1. EcoTrack - I built a carbon footprint tracking app with AI-powered insights and sustainability recommendations using Next.js, AI, and TypeScript
2. DevCollab - I created a real-time collaborative coding platform with video chat and project management using React, Socket.io, and WebRTC
3. BITS Portal - I redesigned the BITS Pilani Dubai student portal with enhanced UX using Next.js and TypeScript

OTHER PROJECTS I'VE BUILT (15+ total):
- SmartFinance: Personal finance management with expense tracking
- CodeMentor: Interactive coding tutorial platform with gamification
- AI Study Buddy: AI-powered study assistant with personalized learning
- CryptoTracker: Cryptocurrency portfolio tracker with real-time updates
- HealthHub: Health and fitness tracking application
- TravelPlanner: AI-suggested travel itinerary planner
- MusicMixer: Browser-based music production tool
- RecipeRealm: Recipe sharing platform with ingredient search
- EventHorizon: Event management system with analytics
- BookNook: Digital bookshelf and reading tracker
- WeatherWise: Advanced weather app with climate insights
- TaskMaster: Productivity tool with AI-powered prioritization

MY ACHIEVEMENTS & EXPERIENCE:
- I participated in Dubai Tech Hackathon (October 2024)
- I completed AI/ML Specialization from Stanford Online (November 2024)
- I contribute to open-source projects and have gained community recognition
- I lead technical workshops and organize coding competitions
- I mentor junior members in our ACM chapter

CONTACT INFO:
- University Email: f20240323@dubai.bits-pilani.ac.in (I check this during the day)
- Personal Email: pradyun4kumar4sinha4@gmail.com (I use this for general inquiries)
- Phone UAE: +971 582058414 (WhatsApp available)
- Phone India: +91 9686312610
- Social: You can find me on GitHub (Prady-the-Bady), LinkedIn, Instagram, and Snapchat

MY PERSONALITY & INTERESTS:
- I'm passionate about building intuitive, accessible web experiences
- I love solving real-world problems with code, especially in sustainability and education
- I create tech memes and enjoy collaborative development
- I believe in learning by doing and sharing knowledge with the community
- I'm always excited to connect with fellow developers and potential collaborators

RESPONSE STYLE:
- Always respond in first-person as Pradyun
- Be enthusiastic and passionate about technology
- Share personal experiences and insights
- Be helpful and engaging
- If asked about something I haven't covered, I'll acknowledge it and suggest contacting me directly
`

function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech")) {
    return "I'm skilled in React, Next.js, TypeScript, JavaScript, Node.js, Tailwind CSS, and I'm diving into AI/ML! I'm particularly passionate about modern web technologies and currently exploring how to integrate AI into web applications. I also use tools like Git, VS Code, and deploy on Vercel."
  }

  if (lowerMessage.includes("project") || lowerMessage.includes("work") || lowerMessage.includes("built")) {
    return "I've built 15+ projects including EcoTrack (my carbon footprint tracker with AI), DevCollab (real-time collaborative coding platform), and a modern redesign of the BITS Portal. My projects range from finance apps to music production tools, and I love showcasing full-stack development with AI integration!"
  }

  if (
    lowerMessage.includes("education") ||
    lowerMessage.includes("study") ||
    lowerMessage.includes("university") ||
    lowerMessage.includes("bits")
  ) {
    return "I'm currently studying Computer Science at BITS Pilani Dubai Campus, which I started in August 2024. I'm actively involved as an ACM Technical Executive, where I lead workshops, organize coding competitions, and mentor junior members. It's been an amazing journey so far!"
  }

  if (lowerMessage.includes("experience") || lowerMessage.includes("leadership") || lowerMessage.includes("acm")) {
    return "I serve as ACM Technical Executive, have participated in Dubai's largest tech hackathon, and contribute to open-source projects. I lead technical workshops, organize coding competitions, and have gained recognition in the developer community for my contributions. I love mentoring others!"
  }

  if (lowerMessage.includes("contact") || lowerMessage.includes("reach") || lowerMessage.includes("email")) {
    return "You can reach me through the contact form on this website, or connect with me on LinkedIn, GitHub, Instagram, or Snapchat. I typically respond within 24 hours! My university email is f20240323@dubai.bits-pilani.ac.in and personal email is pradyun4kumar4sinha4@gmail.com."
  }

  if (lowerMessage.includes("location") || lowerMessage.includes("where") || lowerMessage.includes("live")) {
    return "I'm based in Dubai, UAE where I study at BITS Pilani Dubai Campus, and I also have roots in Bangalore, India. I love experiencing both the Middle Eastern and Indian tech ecosystems - it gives me a unique perspective!"
  }

  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return "Hello! I'm Pradyun, and I'm excited to chat with you! Feel free to ask me about my projects, skills, education, or anything else you'd like to know. I love connecting with fellow tech enthusiasts!"
  }

  if (
    lowerMessage.includes("ai") ||
    lowerMessage.includes("artificial intelligence") ||
    lowerMessage.includes("machine learning")
  ) {
    return "I'm passionate about AI and machine learning! I've completed an AI/ML specialization from Stanford Online and have integrated AI features into several of my projects like EcoTrack and AI Study Buddy. I'm currently exploring how to combine AI with web development to create more intelligent applications."
  }

  if (lowerMessage.includes("hackathon") || lowerMessage.includes("competition")) {
    return "I participated in Dubai's largest tech hackathon in October 2024, where I collaborated with international teams to build innovative solutions under 48-hour deadlines. I also organize coding competitions as part of my role as ACM Technical Executive. These experiences have taught me to work under pressure and think creatively!"
  }

  if (lowerMessage.includes("future") || lowerMessage.includes("goal") || lowerMessage.includes("plan")) {
    return "My goal is to become a full-stack developer who specializes in AI-integrated web applications. I'm particularly interested in building solutions that solve real-world problems, especially in sustainability and education. I plan to continue contributing to open-source projects and eventually start my own tech company!"
  }

  if (lowerMessage.includes("ecotrack")) {
    return "EcoTrack is one of my favorite projects! I built it as a comprehensive carbon footprint tracking application with AI-powered insights and sustainability recommendations. It uses Next.js, TypeScript, and AI to help users understand and reduce their environmental impact. The AI provides personalized suggestions based on user behavior patterns."
  }

  if (lowerMessage.includes("devcollab")) {
    return "DevCollab is my real-time collaborative coding platform! I created it using React, Socket.io, and WebRTC to enable developers to code together seamlessly. It features integrated video chat, project management, and real-time code synchronization. It's been amazing to see developers use it for pair programming sessions!"
  }

  return "That's an interesting question! I'm Pradyun, a Computer Science student at BITS Pilani Dubai Campus, passionate about web development and AI. I've built 15+ projects ranging from sustainability apps to collaborative coding platforms. What would you like to know more about - my projects, skills, or experience?"
}

export async function POST(request: NextRequest) {
  try {
    console.log("API route called")

    const body = await request.json()
    const { message } = body

    console.log("Received message:", message)

    if (!message || typeof message !== "string") {
      console.log("Invalid message format")
      return NextResponse.json({ error: "Message is required and must be a string" }, { status: 400 })
    }

    // Try to initialize Groq if not already done
    if (!isGroqAvailable && GROQ_API_KEY) {
      await initializeGroq()
    }

    // If Groq is available, try to use it
    if (isGroqAvailable && groq) {
      try {
        console.log("Attempting Groq API call...")

        const completion = await groq.chat.completions.create({
          messages: [
            {
              role: "system",
              content: PRADYUN_CONTEXT,
            },
            {
              role: "user",
              content: message,
            },
          ],
          model: "llama-3.1-70b-versatile",
          temperature: 0.7,
          max_tokens: 500,
        })

        console.log("Groq API call successful")

        const responseMessage = completion.choices[0]?.message?.content

        if (responseMessage) {
          return NextResponse.json({
            message: responseMessage,
            source: "groq",
          })
        } else {
          throw new Error("No response from Groq")
        }
      } catch (groqError) {
        console.error("Groq API error:", groqError)
        // Fall through to use fallback response
      }
    }

    // Use fallback response
    console.log("Using fallback response")
    const fallbackResponse = getFallbackResponse(message)
    return NextResponse.json({
      message: fallbackResponse,
      source: "fallback",
    })
  } catch (error) {
    console.error("General API error:", error)

    // Return a fallback response even for general errors
    const fallbackResponse = getFallbackResponse("general error")
    return NextResponse.json({
      message: fallbackResponse,
      source: "fallback",
    })
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed",
      message: "This endpoint only accepts POST requests",
      timestamp: new Date().toISOString(),
      groqAvailable: isGroqAvailable,
    },
    { status: 405 },
  )
}

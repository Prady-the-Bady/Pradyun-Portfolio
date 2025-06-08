import { type NextRequest, NextResponse } from "next/server"

const PRADYUN_RESPONSES = {
  skills: [
    "I'm skilled in React, Next.js, TypeScript, JavaScript, Node.js, Tailwind CSS, and I'm diving into AI/ML! I'm particularly passionate about modern web technologies and currently exploring how to integrate AI into web applications.",
    "My tech stack includes React, Next.js, TypeScript, JavaScript, Node.js, Tailwind CSS, Framer Motion, Git, VS Code, and Vercel. I'm also learning AI/ML, Three.js, and advanced React patterns.",
    "I specialize in frontend development with React and Next.js, but I also work with backend technologies like Node.js. I'm passionate about creating responsive, accessible, and performant user interfaces.",
  ],
  projects: [
    "I've built 15+ projects including EcoTrack (my carbon footprint tracker with AI), DevCollab (real-time collaborative coding platform), and a modern redesign of the BITS Portal. My projects showcase full-stack development and AI integration.",
    "Some of my featured projects include EcoTrack for sustainability tracking, DevCollab for collaborative coding, SmartFinance for personal finance management, and AI Study Buddy for personalized learning. Each project demonstrates different aspects of modern web development.",
    "My project portfolio ranges from sustainability apps like EcoTrack to productivity tools like TaskMaster. I've also built creative projects like MusicMixer and community platforms like RecipeRealm. All my projects are available on GitHub!",
  ],
  education: [
    "I'm currently studying Computer Science at BITS Pilani Dubai Campus, which I started in August 2024. I'm actively involved as an ACM Technical Executive, leading workshops, organizing coding competitions, and mentoring junior members.",
    "I'm a Computer Science student at BITS Pilani Dubai Campus. As ACM Technical Executive, I organize technical workshops, coding competitions, and mentor junior students. I've also completed an AI/ML specialization from Stanford Online.",
    "I study at BITS Pilani Dubai Campus and have been actively involved in the tech community there. I lead the ACM chapter's technical activities and have participated in Dubai's largest tech hackathon.",
  ],
  experience: [
    "I serve as ACM Technical Executive, have participated in Dubai's largest tech hackathon, and contribute to open-source projects. I lead technical workshops, organize coding competitions, and have gained recognition in the developer community.",
    "My experience includes leading technical workshops, organizing coding competitions, participating in hackathons, and contributing to open-source projects. I've also mentored junior developers and built a strong portfolio of 15+ projects.",
    "I have hands-on experience in full-stack development, AI integration, and technical leadership. I've participated in international hackathons, led technical workshops, and contributed to various open-source projects.",
  ],
  contact: [
    "You can reach me through the contact form on this website, or connect with me on LinkedIn, GitHub, Instagram, or Snapchat. I typically respond within 24 hours! My university email is f20240323@dubai.bits-pilani.ac.in and personal email is pradyun4kumar4sinha4@gmail.com.",
    "I'm available through multiple channels: email (f20240323@dubai.bits-pilani.ac.in for university matters, pradyun4kumar4sinha4@gmail.com for general inquiries), LinkedIn, GitHub, Instagram, and Snapchat. I'm also reachable via WhatsApp at +971 582058414.",
    "Feel free to contact me through the contact form on this portfolio, or reach out directly via email or social media. I'm active on GitHub, LinkedIn, and Instagram, and I typically respond to messages within 24 hours.",
  ],
  location: [
    "I'm based in Dubai, UAE where I study at BITS Pilani Dubai Campus, and I also have roots in Bangalore, India. I love experiencing both the Middle Eastern and Indian tech ecosystems!",
    "I split my time between Dubai, UAE (where I study) and Bangalore, India (my home). This gives me a unique perspective on both Middle Eastern and Indian tech ecosystems.",
    "Currently in Dubai for my studies at BITS Pilani Dubai Campus, but I'm originally from Bangalore, India. I enjoy the multicultural environment of Dubai and the tech scene in both cities.",
  ],
  ai: [
    "I'm passionate about AI and machine learning! I've completed an AI/ML specialization from Stanford Online and have integrated AI features into several of my projects like EcoTrack and AI Study Buddy. I'm currently exploring how to combine AI with web development.",
    "AI and ML fascinate me! I've integrated AI features into projects like EcoTrack for carbon footprint insights and AI Study Buddy for personalized learning. I'm always exploring new ways to make applications more intelligent.",
    "I'm actively learning AI/ML and have already implemented AI features in several projects. My goal is to create web applications that leverage AI to solve real-world problems, especially in sustainability and education.",
  ],
  ecotrack: [
    "EcoTrack is one of my favorite projects! I built it as a comprehensive carbon footprint tracking application with AI-powered insights and sustainability recommendations. It uses Next.js, TypeScript, and AI to help users understand and reduce their environmental impact.",
    "I created EcoTrack to help people track their carbon footprint with AI-powered recommendations. The app analyzes user behavior patterns and provides personalized sustainability suggestions. It's built with Next.js and integrates machine learning for intelligent insights.",
    "EcoTrack represents my passion for sustainability tech! It's a full-stack application that combines environmental awareness with cutting-edge AI technology to provide users with actionable insights about their carbon footprint.",
  ],
  devcollab: [
    "DevCollab is my real-time collaborative coding platform! I created it using React, Socket.io, and WebRTC to enable developers to code together seamlessly. It features integrated video chat, project management, and real-time code synchronization.",
    "I built DevCollab to solve the challenge of remote pair programming. It's a comprehensive platform with real-time code editing, video chat, screen sharing, and project management features. Seeing developers use it for collaboration has been incredibly rewarding!",
    "DevCollab combines my love for coding with the need for better developer collaboration tools. It uses WebRTC for video communication and Socket.io for real-time code synchronization, making remote development feel like working side by side.",
  ],
  default: [
    "That's an interesting question! I'm Pradyun, a Computer Science student at BITS Pilani Dubai Campus, passionate about web development and AI. I've built 15+ projects ranging from sustainability apps to collaborative coding platforms. What would you like to know more about?",
    "I'm Pradyun Kumar Sinha, a Computer Science student and aspiring full-stack developer. I'm passionate about creating innovative web applications and exploring AI integration. Feel free to ask about my projects, skills, education, or experience!",
    "Thanks for your interest! I'm a developer who loves building modern web applications with React, Next.js, and TypeScript. I'm also exploring AI/ML and have integrated these technologies into several of my projects. What would you like to know more about?",
  ],
}

function getRandomResponse(category: keyof typeof PRADYUN_RESPONSES): string {
  const responses = PRADYUN_RESPONSES[category]
  return responses[Math.floor(Math.random() * responses.length)]
}

function getSmartResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes("skill") || lowerMessage.includes("technology") || lowerMessage.includes("tech")) {
    return getRandomResponse("skills")
  }

  if (lowerMessage.includes("project") || lowerMessage.includes("work") || lowerMessage.includes("built")) {
    return getRandomResponse("projects")
  }

  if (
    lowerMessage.includes("education") ||
    lowerMessage.includes("study") ||
    lowerMessage.includes("university") ||
    lowerMessage.includes("bits")
  ) {
    return getRandomResponse("education")
  }

  if (lowerMessage.includes("experience") || lowerMessage.includes("leadership") || lowerMessage.includes("acm")) {
    return getRandomResponse("experience")
  }

  if (lowerMessage.includes("contact") || lowerMessage.includes("reach") || lowerMessage.includes("email")) {
    return getRandomResponse("contact")
  }

  if (lowerMessage.includes("location") || lowerMessage.includes("where") || lowerMessage.includes("live")) {
    return getRandomResponse("location")
  }

  if (
    lowerMessage.includes("ai") ||
    lowerMessage.includes("artificial intelligence") ||
    lowerMessage.includes("machine learning")
  ) {
    return getRandomResponse("ai")
  }

  if (lowerMessage.includes("ecotrack")) {
    return getRandomResponse("ecotrack")
  }

  if (lowerMessage.includes("devcollab")) {
    return getRandomResponse("devcollab")
  }

  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return "Hello! I'm Pradyun, and I'm excited to chat with you! Feel free to ask me about my projects, skills, education, or anything else you'd like to know. I love connecting with fellow tech enthusiasts!"
  }

  return getRandomResponse("default")
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message } = body

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required and must be a string" }, { status: 400 })
    }

    const response = getSmartResponse(message)

    return NextResponse.json({
      message: response,
      source: "smart-fallback",
    })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({
      message: "I'm having some technical difficulties. Feel free to explore my portfolio or contact me directly!",
      source: "error-fallback",
    })
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Simple chat API is working!",
    timestamp: new Date().toISOString(),
  })
}

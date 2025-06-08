"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, Code, Coffee, Quote } from "lucide-react"

const inspiringQuotes = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    quote: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    quote: "Everything you can imagine is real.",
    author: "Pablo Picasso",
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    quote: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    quote: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  {
    quote: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    quote: "The most disastrous thing that you can ever learn is your first programming language.",
    author: "Alan Kay",
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [quote, setQuote] = useState(inspiringQuotes[0])

  useEffect(() => {
    // Change quote every 10 seconds
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * inspiringQuotes.length)
      setQuote(inspiringQuotes[randomIndex])
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12">
      <div className="container mx-auto px-4">
        {/* Quote Section */}
        <motion.div
          className="mb-10 p-6 bg-gradient-to-r from-blue-900/30 to-violet-900/30 rounded-lg border border-blue-800/30 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Quote className="w-8 h-8 mx-auto mb-4 text-blue-400 opacity-70" />
          <p className="text-xl italic text-blue-100 mb-2">{quote.quote}</p>
          <p className="text-sm text-blue-300">— {quote.author}</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
              Pradyun Kumar
            </h3>
            <p className="text-slate-300">
              Aspiring developer passionate about creating innovative solutions and building the future through code.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>and</span>
              <Coffee className="w-4 h-4 text-amber-500" />
              <span>in Dubai & Bangalore</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "About", href: "#about" },
                { name: "Projects", href: "#projects" },
                { name: "Skills", href: "#skills" },
                { name: "GitHub", href: "#github" },
                { name: "Journey", href: "#timeline" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-blue-400 transition-colors duration-200"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Built With</h4>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-sm border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Code className="w-4 h-4" />
              <span>Open source on GitHub</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-slate-400 text-sm">© {currentYear} Pradyun Kumar Sinha. All rights reserved.</div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>BITS Pilani, Dubai Campus</span>
            <span>•</span>
            <span>Computer Science Student</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

"use client"

import { motion } from "framer-motion"
import { GraduationCap, Code, Smile } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="overflow-hidden backdrop-blur-lg bg-white/30 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800">
              <CardContent className="p-6">
                <div className="relative mx-auto mb-6 w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/50 dark:border-blue-400/50 shadow-lg shadow-blue-500/20 dark:shadow-blue-400/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20 dark:from-blue-400/20 dark:to-violet-400/20" />
                  <img
                    src="/images/pradyun-profile.jpg"
                    alt="Pradyun Kumar Sinha"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-center">Pradyun Kumar Sinha</h3>
                  <p className="text-slate-700 dark:text-slate-300 text-center">
                    A passionate learner, creative thinker, and aspiring full-stack developer with a love for building
                    beautiful, functional web experiences.
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 px-3 py-1 bg-blue-500/10 dark:bg-blue-400/10 border-blue-500/30 dark:border-blue-400/30 text-blue-700 dark:text-blue-300"
                    >
                      <GraduationCap className="w-4 h-4" />
                      Student @ BITS Pilani, Dubai
                    </Badge>
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 px-3 py-1 bg-violet-500/10 dark:bg-violet-400/10 border-violet-500/30 dark:border-violet-400/30 text-violet-700 dark:text-violet-300"
                    >
                      <Code className="w-4 h-4" />
                      Web Dev Lover
                    </Badge>
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 px-3 py-1 bg-pink-500/10 dark:bg-pink-400/10 border-pink-500/30 dark:border-pink-400/30 text-pink-700 dark:text-pink-300"
                    >
                      <Smile className="w-4 h-4" />
                      Meme Maker
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">My Journey</h3>
            <p className="text-slate-700 dark:text-slate-300">
              I'm currently pursuing my degree at BITS Pilani, Dubai Campus, where I'm diving deep into the world of
              computer science and software development.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              My passion for web development started when I built my first website, and since then, I've been on a
              journey to master modern frameworks like React and Next.js, along with exploring the exciting
              possibilities of AI and machine learning.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              When I'm not coding, you might find me creating tech memes, participating in hackathons, or contributing
              to open-source projects. I believe in learning by doing and sharing knowledge with the community.
            </p>

            <div className="pt-4">
              <h4 className="text-lg font-semibold mb-2">What drives me</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                <li>Building intuitive, accessible web experiences</li>
                <li>Solving real-world problems with code</li>
                <li>Continuous learning and improvement</li>
                <li>Collaborating with other passionate developers</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

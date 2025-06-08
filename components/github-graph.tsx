"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Star, GitFork, Users } from "lucide-react"

interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

interface GitHubStats {
  totalContributions: number
  totalRepos: number
  totalStars: number
  totalForks: number
  followers: number
  following: number
  longestStreak: number
  currentStreak: number
}

export function GitHubGraph() {
  const [contributions, setContributions] = useState<ContributionDay[]>([])
  const [stats, setStats] = useState<GitHubStats>({
    totalContributions: 0,
    totalRepos: 0,
    totalStars: 0,
    totalForks: 0,
    followers: 0,
    following: 0,
    longestStreak: 0,
    currentStreak: 0,
  })

  useEffect(() => {
    // Generate mock contribution data for the past year
    const generateMockData = () => {
      const data: ContributionDay[] = []
      const today = new Date()
      let total = 0
      let currentStreak = 0
      let longestStreak = 0
      let tempStreak = 0

      for (let i = 364; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)

        // Generate realistic contribution patterns
        const dayOfWeek = date.getDay()
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
        const baseChance = isWeekend ? 0.4 : 0.8

        let count = 0
        if (Math.random() < baseChance) {
          count = Math.floor(Math.random() * 12) + 1
          tempStreak++
          if (i === 0) currentStreak = tempStreak
        } else {
          if (tempStreak > longestStreak) longestStreak = tempStreak
          tempStreak = 0
        }

        total += count

        const level = count === 0 ? 0 : count <= 3 ? 1 : count <= 6 ? 2 : count <= 9 ? 3 : 4

        data.push({
          date: date.toISOString().split("T")[0],
          count,
          level: level as 0 | 1 | 2 | 3 | 4,
        })
      }

      setContributions(data)
      setStats({
        totalContributions: total,
        totalRepos: 24,
        totalStars: 156,
        totalForks: 43,
        followers: 89,
        following: 67,
        longestStreak: Math.max(longestStreak, tempStreak),
        currentStreak,
      })
    }

    generateMockData()
  }, [])

  const getLevelColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-slate-100 dark:bg-slate-800"
      case 1:
        return "bg-green-200 dark:bg-green-900"
      case 2:
        return "bg-green-300 dark:bg-green-700"
      case 3:
        return "bg-green-400 dark:bg-green-600"
      case 4:
        return "bg-green-500 dark:bg-green-500"
      default:
        return "bg-slate-100 dark:bg-slate-800"
    }
  }

  const weeks = []
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7))
  }

  const statCards = [
    { label: "Repositories", value: stats.totalRepos, icon: GitBranch, color: "text-blue-500" },
    { label: "Stars Earned", value: stats.totalStars, icon: Star, color: "text-yellow-500" },
    { label: "Forks", value: stats.totalForks, icon: GitFork, color: "text-green-500" },
    { label: "Followers", value: stats.followers, icon: Users, color: "text-purple-500" },
  ]

  return (
    <section id="github" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          GitHub Activity & Stats
        </motion.h2>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {statCards.map((stat, index) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-4">
                <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between flex-wrap gap-4">
                <span>Contribution Graph</span>
                <div className="flex gap-4 flex-wrap">
                  <Badge variant="secondary">{stats.totalContributions} contributions this year</Badge>
                  <Badge variant="outline">Current streak: {stats.currentStreak} days</Badge>
                  <Badge variant="outline">Longest streak: {stats.longestStreak} days</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="flex gap-1 min-w-max mb-4">
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                      {week.map((day, dayIndex) => (
                        <motion.div
                          key={day.date}
                          className={`w-3 h-3 rounded-sm ${getLevelColor(day.level)} transition-colors hover:ring-2 hover:ring-blue-500 dark:hover:ring-blue-400 cursor-pointer`}
                          title={`${day.count} contributions on ${day.date}`}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.2,
                            delay: (weekIndex * 7 + dayIndex) * 0.001,
                          }}
                          whileHover={{ scale: 1.3 }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>Less</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div key={level} className={`w-3 h-3 rounded-sm ${getLevelColor(level)}`} />
                  ))}
                </div>
                <span>More</span>
              </div>

              {/* Additional Stats */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-green-500">{stats.totalContributions}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Total Contributions</div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-blue-500">{stats.currentStreak}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Current Streak</div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-purple-500">{stats.longestStreak}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Longest Streak</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

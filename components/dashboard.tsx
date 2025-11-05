"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, Trophy, TrendingUp, BookOpen, Code, Zap, ArrowRight, Star, Target, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export function Dashboard() {
  const [userStats] = useState({
    level: 18,
    xp: 2450,
    xpToNext: 3000,
    streak: 7,
    totalChallenges: 45,
    completedChallenges: 32,
    rank: 156,
    totalUsers: 12450,
  })

  const recentAchievements = [
    { name: "Speed Demon", icon: Clock, earned: "2 hours ago" },
    { name: "Perfect Score", icon: Target, earned: "Yesterday" },
    { name: "Week Warrior", icon: Star, earned: "3 days ago" },
  ]

  const quickActions = [
    {
      title: "Daily Challenge",
      description: "Complete today's coding challenge",
      href: "/challenges",
      icon: Calendar,
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "Continue Learning",
      description: "Resume JavaScript Fundamentals",
      href: "/learn",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Practice Coding",
      description: "Try the interactive playground",
      href: "/practice",
      icon: Code,
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "View Leaderboard",
      description: "See your ranking",
      href: "/compete",
      icon: Trophy,
      color: "from-yellow-500 to-orange-600",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-gray-300">Ready to continue your coding journey?</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">{userStats.level}</span>
          </div>
          <h3 className="font-medium mb-2">Current Level</h3>
          <Progress value={(userStats.xp / userStats.xpToNext) * 100} className="h-2" />
          <p className="text-sm text-gray-400 mt-1">
            {userStats.xp}/{userStats.xpToNext} XP
          </p>
        </div>

        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">{userStats.streak}</span>
          </div>
          <h3 className="font-medium mb-2">Day Streak</h3>
          <p className="text-sm text-gray-400">Keep it up!</p>
        </div>

        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <Target className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">{userStats.completedChallenges}</span>
          </div>
          <h3 className="font-medium mb-2">Challenges Completed</h3>
          <Progress value={(userStats.completedChallenges / userStats.totalChallenges) * 100} className="h-2" />
          <p className="text-sm text-gray-400 mt-1">
            {userStats.completedChallenges}/{userStats.totalChallenges} total
          </p>
        </div>

        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">#{userStats.rank}</span>
          </div>
          <h3 className="font-medium mb-2">Global Rank</h3>
          <p className="text-sm text-gray-400">
            Top {Math.round((userStats.rank / userStats.totalUsers) * 100)}% of users
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link key={action.title} href={action.href}>
                <div
                  className={`bg-gradient-to-r ${action.color} rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{action.title}</h3>
                      <p className="text-white/80 text-sm">{action.description}</p>
                    </div>
                    <div className="flex items-center">
                      <Icon className="h-6 w-6 mr-2" />
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <h2 className="text-xl font-bold mb-4">Recent Achievements</h2>
          <div className="space-y-4">
            {recentAchievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div key={index} className="flex items-center p-3 bg-indigo-900/30 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{achievement.name}</h3>
                    <p className="text-sm text-gray-400">{achievement.earned}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <Link href="/achievements">
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Achievements
            </Button>
          </Link>
        </div>

        <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
          <h2 className="text-xl font-bold mb-4">Learning Progress</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">JavaScript Fundamentals</span>
                <span className="text-sm text-gray-400">6/10</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">DOM Manipulation</span>
                <span className="text-sm text-gray-400">2/8</span>
              </div>
              <Progress value={25} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Async JavaScript</span>
                <span className="text-sm text-gray-400">0/12</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
          </div>
          <Link href="/learn">
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              Continue Learning
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

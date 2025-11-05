"use client"

import type React from "react"

import { useState } from "react"
import { Trophy, Star, Award, Medal, Clock, Zap, Target, Flame } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

interface Achievement {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  progress: number
  total: number
  completed: boolean
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary"
  xpReward: number
  dateEarned?: string
}

export function AchievementsShowcase() {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "first_code",
      name: "Hello World",
      description: "Complete your first coding challenge",
      icon: <Star className="h-6 w-6" />,
      progress: 1,
      total: 1,
      completed: true,
      rarity: "common",
      xpReward: 50,
      dateEarned: "2 days ago",
    },
    {
      id: "streak_7",
      name: "On Fire",
      description: "Maintain a 7-day streak",
      icon: <Flame className="h-6 w-6" />,
      progress: 7,
      total: 7,
      completed: true,
      rarity: "uncommon",
      xpReward: 100,
      dateEarned: "Yesterday",
    },
    {
      id: "perfect_score",
      name: "Perfectionist",
      description: "Complete a quiz with 100% accuracy",
      icon: <Target className="h-6 w-6" />,
      progress: 1,
      total: 1,
      completed: true,
      rarity: "uncommon",
      xpReward: 150,
      dateEarned: "3 days ago",
    },
    {
      id: "speed_demon",
      name: "Speed Demon",
      description: "Complete 5 challenges in under 10 minutes each",
      icon: <Clock className="h-6 w-6" />,
      progress: 3,
      total: 5,
      completed: false,
      rarity: "rare",
      xpReward: 200,
    },
    {
      id: "js_master",
      name: "JavaScript Master",
      description: "Complete all JavaScript fundamentals challenges",
      icon: <Award className="h-6 w-6" />,
      progress: 6,
      total: 10,
      completed: false,
      rarity: "epic",
      xpReward: 500,
    },
    {
      id: "streak_30",
      name: "Unstoppable",
      description: "Maintain a 30-day streak",
      icon: <Zap className="h-6 w-6" />,
      progress: 7,
      total: 30,
      completed: false,
      rarity: "legendary",
      xpReward: 1000,
    },
  ])

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "from-green-500 to-emerald-500 border-green-500/50"
      case "uncommon":
        return "from-blue-500 to-cyan-500 border-blue-500/50"
      case "rare":
        return "from-purple-500 to-indigo-500 border-purple-500/50"
      case "epic":
        return "from-pink-500 to-purple-500 border-pink-500/50"
      case "legendary":
        return "from-yellow-400 to-orange-500 border-yellow-400/50"
      default:
        return "from-gray-500 to-gray-600 border-gray-500/50"
    }
  }

  const completedAchievements = achievements.filter((a) => a.completed)
  const inProgressAchievements = achievements.filter((a) => !a.completed)

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Trophy className="text-yellow-400 mr-2" />
          <h2 className="text-xl font-bold">Achievements</h2>
        </div>

        <div className="flex items-center space-x-1 bg-indigo-900/50 px-3 py-1 rounded-full text-sm">
          <Medal className="h-4 w-4 text-yellow-400 mr-1" />
          <span>
            {completedAchievements.length}/{achievements.length} Unlocked
          </span>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-lg border p-4 ${
                  achievement.completed
                    ? `bg-gradient-to-br opacity-100 ${getRarityColor(achievement.rarity)}`
                    : "bg-gray-800/30 border-gray-700/50 opacity-70"
                }`}
              >
                <div className="flex items-start">
                  <div className={`p-3 rounded-lg bg-black/20 mr-4 ${achievement.completed ? "" : "grayscale"}`}>
                    {achievement.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold">{achievement.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-black/20">{achievement.rarity}</span>
                    </div>

                    <p className="text-sm mb-3">{achievement.description}</p>

                    <div className="flex items-center justify-between mb-2 text-sm">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1 text-yellow-400" />
                        <span>{achievement.xpReward} XP</span>
                      </div>
                      <div>
                        {achievement.progress}/{achievement.total}
                      </div>
                    </div>

                    <Progress value={(achievement.progress / achievement.total) * 100} className="h-2 bg-black/20" />

                    {achievement.completed && achievement.dateEarned && (
                      <div className="text-right text-xs mt-2 opacity-80">Earned {achievement.dateEarned}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completedAchievements.length > 0 ? (
              completedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`rounded-lg border p-4 bg-gradient-to-br ${getRarityColor(achievement.rarity)}`}
                >
                  {/* Same content as above */}
                  <div className="flex items-start">
                    <div className="p-3 rounded-lg bg-black/20 mr-4">{achievement.icon}</div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold">{achievement.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-black/20">{achievement.rarity}</span>
                      </div>

                      <p className="text-sm mb-3">{achievement.description}</p>

                      <div className="flex items-center justify-between mb-2 text-sm">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-400" />
                          <span>{achievement.xpReward} XP</span>
                        </div>
                        <div>
                          {achievement.progress}/{achievement.total}
                        </div>
                      </div>

                      <Progress value={100} className="h-2 bg-black/20" />

                      {achievement.dateEarned && (
                        <div className="text-right text-xs mt-2 opacity-80">Earned {achievement.dateEarned}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-8">
                <Trophy className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Achievements Yet</h3>
                <p className="text-gray-400">Complete challenges to earn achievements!</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="in-progress">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgressAchievements.length > 0 ? (
              inProgressAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="rounded-lg border p-4 bg-gray-800/30 border-gray-700/50 opacity-70"
                >
                  {/* Same content as above */}
                  <div className="flex items-start">
                    <div className="p-3 rounded-lg bg-black/20 mr-4 grayscale">{achievement.icon}</div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold">{achievement.name}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-black/20">{achievement.rarity}</span>
                      </div>

                      <p className="text-sm mb-3">{achievement.description}</p>

                      <div className="flex items-center justify-between mb-2 text-sm">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-400" />
                          <span>{achievement.xpReward} XP</span>
                        </div>
                        <div>
                          {achievement.progress}/{achievement.total}
                        </div>
                      </div>

                      <Progress value={(achievement.progress / achievement.total) * 100} className="h-2 bg-black/20" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-8">
                <Award className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">All Achievements Completed!</h3>
                <p className="text-gray-400">Congratulations! You've completed all available achievements.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

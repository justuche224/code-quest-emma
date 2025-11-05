"use client"

import { useState } from "react"
import { Trophy, Medal, TrendingUp, Users, Filter } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface LeaderboardUser {
  id: number
  name: string
  avatar?: string
  score: number
  rank: number
  level: number
  streak: number
  change: "up" | "down" | "same"
}

export function Leaderboard() {
  const [timeframe, setTimeframe] = useState("weekly")

  const users: LeaderboardUser[] = [
    {
      id: 1,
      name: "CodeMaster",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 12450,
      rank: 1,
      level: 42,
      streak: 15,
      change: "same",
    },
    {
      id: 2,
      name: "JavaScriptNinja",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 10280,
      rank: 2,
      level: 38,
      streak: 7,
      change: "up",
    },
    {
      id: 3,
      name: "DevGuru",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 9870,
      rank: 3,
      level: 35,
      streak: 12,
      change: "down",
    },
    {
      id: 4,
      name: "CodeWizard",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 8450,
      rank: 4,
      level: 31,
      streak: 5,
      change: "up",
    },
    {
      id: 5,
      name: "ByteBender",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 7920,
      rank: 5,
      level: 29,
      streak: 3,
      change: "down",
    },
    // Current user
    {
      id: 6,
      name: "You",
      avatar: "/placeholder.svg?height=40&width=40",
      score: 5430,
      rank: 24,
      level: 18,
      streak: 4,
      change: "up",
    },
  ]

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-400" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-300" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />
    return <span className="text-gray-400 font-mono">{rank}</span>
  }

  const getChangeIcon = (change: string) => {
    if (change === "up") return <TrendingUp className="h-4 w-4 text-green-400" />
    if (change === "down") return <TrendingUp className="h-4 w-4 text-red-400 transform rotate-180" />
    return null
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Trophy className="text-yellow-400 mr-2" />
          <h2 className="text-xl font-bold">Leaderboard</h2>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-indigo-900/50 border border-indigo-700 rounded px-2 py-1 text-sm"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="alltime">All Time</option>
          </select>

          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="global">
        <TabsList className="mb-4">
          <TabsTrigger value="global">
            <Users className="h-4 w-4 mr-1" /> Global
          </TabsTrigger>
          <TabsTrigger value="friends">Friends</TabsTrigger>
        </TabsList>

        <TabsContent value="global">
          <div className="space-y-4">
            <div className="grid grid-cols-12 text-sm text-gray-400 px-4 py-2">
              <div className="col-span-1">Rank</div>
              <div className="col-span-5">User</div>
              <div className="col-span-2 text-right">Score</div>
              <div className="col-span-2 text-right">Level</div>
              <div className="col-span-2 text-right">Streak</div>
            </div>

            {users.slice(0, 5).map((user) => (
              <div
                key={user.id}
                className="grid grid-cols-12 items-center px-4 py-3 rounded-lg bg-indigo-900/20 border border-indigo-800/30"
              >
                <div className="col-span-1 flex justify-center">{getRankIcon(user.rank)}</div>
                <div className="col-span-5 flex items-center">
                  <Avatar className="h-8 w-8 mr-2">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{user.name}</span>
                </div>
                <div className="col-span-2 text-right font-mono font-medium">{user.score.toLocaleString()}</div>
                <div className="col-span-2 text-right">
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                    Lvl {user.level}
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-end">
                  <span className="font-medium mr-1">{user.streak}</span>
                  {getChangeIcon(user.change)}
                </div>
              </div>
            ))}

            <div className="mt-2 text-center text-sm text-gray-400">• • •</div>

            <div className="grid grid-cols-12 items-center px-4 py-3 rounded-lg bg-purple-900/30 border border-purple-800/50">
              <div className="col-span-1 flex justify-center">
                <span className="text-white font-medium">{users[5].rank}</span>
              </div>
              <div className="col-span-5 flex items-center">
                <Avatar className="h-8 w-8 mr-2 ring-2 ring-purple-500">
                  <AvatarImage src={users[5].avatar || "/placeholder.svg"} />
                  <AvatarFallback>{users[5].name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-white">{users[5].name}</span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium">{users[5].score.toLocaleString()}</div>
              <div className="col-span-2 text-right">
                <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                  Lvl {users[5].level}
                </span>
              </div>
              <div className="col-span-2 flex items-center justify-end">
                <span className="font-medium mr-1">{users[5].streak}</span>
                {getChangeIcon(users[5].change)}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="friends">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Users className="h-12 w-12 text-gray-500 mb-4" />
            <h3 className="text-lg font-medium mb-2">No Friends Added Yet</h3>
            <p className="text-gray-400 mb-4">Add friends to compare your progress and compete together!</p>
            <Button>Add Friends</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

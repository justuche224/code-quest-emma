"use client"

import { useState } from "react"
import { User, Trophy, Calendar, Code, Star, Edit, Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function UserProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [userInfo, setUserInfo] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    bio: "Passionate developer learning new technologies every day!",
    location: "San Francisco, CA",
    joinDate: "January 2024",
    favoriteLanguage: "JavaScript",
  })

  const stats = {
    level: 18,
    xp: 2450,
    xpToNext: 3000,
    totalChallenges: 45,
    completedChallenges: 32,
    streak: 7,
    longestStreak: 15,
    totalXP: 12450,
    rank: 156,
  }

  const badges = [
    { name: "First Steps", description: "Completed first challenge", rarity: "common" },
    { name: "Speed Demon", description: "Completed 5 challenges under 10 minutes", rarity: "rare" },
    { name: "Perfect Score", description: "100% accuracy on a quiz", rarity: "uncommon" },
    { name: "Week Warrior", description: "7-day streak", rarity: "uncommon" },
  ]

  const activityData = [
    { date: "2024-01-15", challenges: 3, xp: 150 },
    { date: "2024-01-14", challenges: 2, xp: 100 },
    { date: "2024-01-13", challenges: 4, xp: 200 },
    { date: "2024-01-12", challenges: 1, xp: 50 },
    { date: "2024-01-11", challenges: 3, xp: 150 },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center">
            <Avatar className="h-20 w-20 mr-6">
              <AvatarImage src="/placeholder.svg?height=80&width=80" />
              <AvatarFallback className="text-2xl">JD</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold mb-1">{userInfo.name}</h1>
              <p className="text-gray-300 mb-2">{userInfo.email}</p>
              <div className="flex items-center text-sm text-gray-400">
                <Calendar className="h-4 w-4 mr-1" />
                <span>Joined {userInfo.joinDate}</span>
              </div>
            </div>
          </div>
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? <X className="h-4 w-4 mr-1" /> : <Edit className="h-4 w-4 mr-1" />}
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Bio</label>
              <textarea
                value={userInfo.bio}
                onChange={(e) => setUserInfo({ ...userInfo, bio: e.target.value })}
                className="w-full bg-indigo-900/50 border border-indigo-700 rounded-lg p-3 text-white"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  value={userInfo.location}
                  onChange={(e) => setUserInfo({ ...userInfo, location: e.target.value })}
                  className="w-full bg-indigo-900/50 border border-indigo-700 rounded-lg p-3 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Favorite Language</label>
                <select
                  value={userInfo.favoriteLanguage}
                  onChange={(e) => setUserInfo({ ...userInfo, favoriteLanguage: e.target.value })}
                  className="w-full bg-indigo-900/50 border border-indigo-700 rounded-lg p-3 text-white"
                >
                  <option value="JavaScript">JavaScript</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="C++">C++</option>
                </select>
              </div>
            </div>
            <Button onClick={() => setIsEditing(false)}>
              <Save className="h-4 w-4 mr-1" />
              Save Changes
            </Button>
          </div>
        ) : (
          <div>
            <p className="text-gray-300 mb-4">{userInfo.bio}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2 text-gray-400" />
                <span>{userInfo.location}</span>
              </div>
              <div className="flex items-center">
                <Code className="h-4 w-4 mr-2 text-gray-400" />
                <span>Loves {userInfo.favoriteLanguage}</span>
              </div>
              <div className="flex items-center">
                <Trophy className="h-4 w-4 mr-2 text-gray-400" />
                <span>Rank #{stats.rank}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <Tabs defaultValue="stats" className="space-y-6">
        <TabsList>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="stats">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
              <div className="flex items-center justify-between mb-4">
                <Trophy className="h-8 w-8 text-yellow-400" />
                <span className="text-2xl font-bold">{stats.level}</span>
              </div>
              <h3 className="font-medium mb-2">Current Level</h3>
              <Progress value={(stats.xp / stats.xpToNext) * 100} className="h-2 mb-2" />
              <p className="text-sm text-gray-400">
                {stats.xp}/{stats.xpToNext} XP to next level
              </p>
            </div>

            <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
              <div className="flex items-center justify-between mb-4">
                <Star className="h-8 w-8 text-purple-400" />
                <span className="text-2xl font-bold">{stats.totalXP.toLocaleString()}</span>
              </div>
              <h3 className="font-medium mb-2">Total XP Earned</h3>
              <p className="text-sm text-gray-400">Lifetime experience points</p>
            </div>

            <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
              <div className="flex items-center justify-between mb-4">
                <Code className="h-8 w-8 text-green-400" />
                <span className="text-2xl font-bold">{stats.completedChallenges}</span>
              </div>
              <h3 className="font-medium mb-2">Challenges Completed</h3>
              <Progress value={(stats.completedChallenges / stats.totalChallenges) * 100} className="h-2 mb-2" />
              <p className="text-sm text-gray-400">
                {stats.completedChallenges}/{stats.totalChallenges} total
              </p>
            </div>

            <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
              <div className="flex items-center justify-between mb-4">
                <Calendar className="h-8 w-8 text-orange-400" />
                <span className="text-2xl font-bold">{stats.streak}</span>
              </div>
              <h3 className="font-medium mb-2">Current Streak</h3>
              <p className="text-sm text-gray-400">Longest: {stats.longestStreak} days</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="badges">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge, index) => (
              <div key={index} className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold">{badge.name}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        badge.rarity === "common"
                          ? "bg-green-500/20 text-green-300"
                          : badge.rarity === "uncommon"
                            ? "bg-blue-500/20 text-blue-300"
                            : "bg-purple-500/20 text-purple-300"
                      }`}
                    >
                      {badge.rarity}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-300">{badge.description}</p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity">
          <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
            <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {activityData.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-lg">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <span>{new Date(day.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-300">{day.challenges} challenges</span>
                    <span className="text-yellow-400">+{day.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm border border-indigo-700/50">
            <h3 className="text-lg font-bold mb-4">Account Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-lg">
                <div>
                  <h4 className="font-medium">Email Notifications</h4>
                  <p className="text-sm text-gray-400">Receive updates about challenges and achievements</p>
                </div>
                <Button variant="outline" size="sm">
                  Configure
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-lg">
                <div>
                  <h4 className="font-medium">Privacy Settings</h4>
                  <p className="text-sm text-gray-400">Control who can see your profile and progress</p>
                </div>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-lg">
                <div>
                  <h4 className="font-medium">Data Export</h4>
                  <p className="text-sm text-gray-400">Download your learning data and progress</p>
                </div>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

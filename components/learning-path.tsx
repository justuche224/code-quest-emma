"use client"

import type React from "react"

import { useState } from "react"
import { CheckCircle, Lock, Star, BookOpen, Code, Database, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Module {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  lessons: number
  completed: number
  unlocked: boolean
  difficulty: "beginner" | "intermediate" | "advanced"
}

export function LearningPath() {
  const [modules, setModules] = useState<Module[]>([
    {
      id: 1,
      title: "JavaScript Fundamentals",
      description: "Learn the basics of JavaScript programming",
      icon: <Code className="h-6 w-6" />,
      lessons: 10,
      completed: 6,
      unlocked: true,
      difficulty: "beginner",
    },
    {
      id: 2,
      title: "DOM Manipulation",
      description: "Learn to interact with HTML using JavaScript",
      icon: <BookOpen className="h-6 w-6" />,
      lessons: 8,
      completed: 2,
      unlocked: true,
      difficulty: "beginner",
    },
    {
      id: 3,
      title: "Asynchronous JavaScript",
      description: "Master promises, async/await and fetch API",
      icon: <Server className="h-6 w-6" />,
      lessons: 12,
      completed: 0,
      unlocked: true,
      difficulty: "intermediate",
    },
    {
      id: 4,
      title: "Working with APIs",
      description: "Learn to connect to external services",
      icon: <Database className="h-6 w-6" />,
      lessons: 8,
      completed: 0,
      unlocked: false,
      difficulty: "intermediate",
    },
    {
      id: 5,
      title: "Advanced JavaScript Patterns",
      description: "Master design patterns and advanced concepts",
      icon: <Star className="h-6 w-6" />,
      lessons: 15,
      completed: 0,
      unlocked: false,
      difficulty: "advanced",
    },
  ])

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "text-green-400 bg-green-500/10"
      case "intermediate":
        return "text-yellow-400 bg-yellow-500/10"
      case "advanced":
        return "text-red-400 bg-red-500/10"
      default:
        return "text-blue-400 bg-blue-500/10"
    }
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <h2 className="text-xl font-bold mb-6">Your Learning Path</h2>

      <div className="space-y-6">
        {modules.map((module) => (
          <div
            key={module.id}
            className={`rounded-lg border ${
              module.unlocked ? "border-indigo-700/50 bg-indigo-900/20" : "border-gray-700/50 bg-gray-800/20"
            } p-4 transition-all hover:shadow-md ${module.unlocked ? "hover:bg-indigo-900/30" : ""}`}
          >
            <div className="flex items-start">
              <div className={`p-3 rounded-lg ${module.unlocked ? "bg-indigo-800/50" : "bg-gray-800/50"} mr-4`}>
                {module.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-lg">{module.title}</h3>
                  <div className="flex items-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty}
                    </span>
                    {!module.unlocked && <Lock className="h-4 w-4 ml-2 text-gray-400" />}
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-3">{module.description}</p>

                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-sm text-gray-400">
                    <BookOpen className="h-4 w-4 mr-1" />
                    <span>{module.lessons} lessons</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    {module.completed}/{module.lessons} completed
                  </div>
                </div>

                <Progress value={(module.completed / module.lessons) * 100} className="h-2 mb-4" />

                <div className="flex justify-between items-center">
                  {module.completed > 0 && module.completed < module.lessons ? (
                    <Button className="bg-indigo-600 hover:bg-indigo-700">Continue</Button>
                  ) : module.completed === module.lessons ? (
                    <div className="flex items-center text-green-400">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      <span>Completed</span>
                    </div>
                  ) : module.unlocked ? (
                    <Button className="bg-indigo-600 hover:bg-indigo-700">Start Learning</Button>
                  ) : (
                    <Button disabled className="bg-gray-700 opacity-50 cursor-not-allowed">
                      Locked
                    </Button>
                  )}

                  {module.unlocked && (
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

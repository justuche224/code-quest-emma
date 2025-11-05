"use client"

import { useState, useEffect } from "react"
import { Calendar, Trophy, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeEditor } from "@/components/code-editor"
import { Progress } from "@/components/ui/progress"

export function DailyChallenge() {
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false)
  const [userCode, setUserCode] = useState("")
  const [completed, setCompleted] = useState(false)
  const [streakDays, setStreakDays] = useState(3)

  // Example daily challenge
  const challenge = {
    title: "Reverse a String",
    description: "Write a function that reverses a string without using the built-in reverse() method.",
    difficulty: "medium",
    xpReward: 50,
    template: "function reverseString(str) {\n  // Your code here\n  \n}",
    tests: [
      { input: "hello", expected: "olleh" },
      { input: "javascript", expected: "tpircsavaj" },
    ],
    hint: "Consider using a loop that swaps characters from the beginning and end of the string.",
  }

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`
  }

  const handleStartChallenge = () => {
    setIsActive(true)
    setUserCode(challenge.template)
  }

  const handleSubmit = () => {
    // In a real app, we would evaluate the code against test cases
    setCompleted(true)
    setIsActive(false)
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Calendar className="text-purple-400 mr-2" />
          <h2 className="text-xl font-bold">Daily Challenge</h2>
        </div>
        <div className="flex items-center bg-indigo-900/50 px-3 py-1 rounded-full">
          <Zap className="text-yellow-400 mr-1 h-4 w-4" />
          <span className="text-sm font-medium">{streakDays} Day Streak</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-bold mb-2">{challenge.title}</h3>
        <div className="flex items-center mb-2">
          <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium mr-2">
            {challenge.difficulty}
          </span>
          <span className="px-2 py-0.5 bg-green-500/20 text-green-300 rounded-full text-xs font-medium flex items-center">
            <Trophy className="h-3 w-3 mr-1" /> {challenge.xpReward} XP
          </span>
        </div>
        <p className="text-gray-300 mb-4">{challenge.description}</p>

        {isActive && (
          <div className="flex items-center mb-4">
            <Clock className="text-red-400 mr-2 h-4 w-4" />
            <span className="text-sm font-medium mr-2">Time remaining: {formatTime(timeLeft)}</span>
            <Progress value={(timeLeft / 300) * 100} className="h-2 flex-1" />
          </div>
        )}
      </div>

      {!isActive && !completed ? (
        <div className="flex justify-center">
          <Button
            onClick={handleStartChallenge}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            Start Challenge
          </Button>
        </div>
      ) : completed ? (
        <div className="text-center p-6 bg-green-900/20 rounded-lg border border-green-500/30">
          <Trophy className="h-12 w-12 text-yellow-400 mx-auto mb-2" />
          <h3 className="text-xl font-bold mb-2">Challenge Completed!</h3>
          <p className="text-gray-300 mb-4">You've earned {challenge.xpReward} XP and maintained your streak!</p>
          <div className="flex justify-center">
            <Button className="bg-gradient-to-r from-green-600 to-emerald-600">View Solution</Button>
          </div>
        </div>
      ) : (
        <>
          <CodeEditor code={userCode} onChange={setUserCode} readOnly={false} />
          <div className="flex justify-between mt-4">
            <Button variant="outline">Show Hint</Button>
            <Button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
            >
              Submit Solution
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { QuestionCard } from "@/components/question-card"
import { GameHeader } from "@/components/game-header"
import { ProgressBar } from "@/components/progress-bar"
import { RewardModal } from "@/components/reward-modal"
import { questionsData } from "@/data/questions"
import confetti from "canvas-confetti"

export function CodeQuest() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [streak, setStreak] = useState(0)
  const [level, setLevel] = useState(1)
  const [xp, setXp] = useState(0)
  const [showReward, setShowReward] = useState(false)
  const [rewardType, setRewardType] = useState("")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const currentQuestion = questionsData.questions[currentQuestionIndex]

  const checkAnswer = () => {
    let correct = false

    if (currentQuestion.type === "mcq") {
      correct = userAnswer === currentQuestion.correctAnswer
    } else if (currentQuestion.type === "fill-in-the-blank") {
      // For fill-in-the-blank, we'll be more lenient and check if the answer contains the correct answer
      correct = userAnswer.trim().includes(currentQuestion.correctAnswer)
    }

    setIsCorrect(correct)
    setShowExplanation(true)

    if (correct) {
      // Calculate points based on difficulty and streak
      const difficultyMultiplier =
        currentQuestion.difficulty === "easy" ? 1 : currentQuestion.difficulty === "medium" ? 2 : 3
      const streakBonus = Math.floor(streak / 3) * 5
      const pointsEarned = 10 * difficultyMultiplier + streakBonus

      setScore((prev) => prev + pointsEarned)
      setStreak((prev) => prev + 1)
      setXp((prev) => prev + pointsEarned)

      // Trigger confetti for correct answers
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })

      // Check for level up
      const newLevel = Math.floor(xp / 100) + 1
      if (newLevel > level) {
        setLevel(newLevel)
        setShowReward(true)
        setRewardType("level")
      }

      // Check for streak rewards
      if (streak > 0 && streak % 5 === 0) {
        setShowReward(true)
        setRewardType("streak")
      }
    } else {
      setStreak(0)
      setLives((prev) => Math.max(0, prev - 1))
    }
  }

  const nextQuestion = () => {
    setUserAnswer("")
    setIsCorrect(null)
    setShowExplanation(false)

    if (currentQuestionIndex < questionsData.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      // Game completed - could show a completion screen
      setShowReward(true)
      setRewardType("complete")
    }
  }

  const restartGame = () => {
    setCurrentQuestionIndex(0)
    setUserAnswer("")
    setScore(0)
    setLives(3)
    setStreak(0)
    setIsCorrect(null)
    setShowExplanation(false)
  }

  // Game over check
  useEffect(() => {
    if (lives === 0) {
      // Could show a game over modal
    }
  }, [lives])

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <GameHeader score={score} lives={lives} streak={streak} level={level} xp={xp} />

      <ProgressBar current={currentQuestionIndex + 1} total={questionsData.questions.length} />

      <div className="mt-8">
        {lives > 0 ? (
          <QuestionCard
            question={currentQuestion}
            userAnswer={userAnswer}
            setUserAnswer={setUserAnswer}
            isCorrect={isCorrect}
            showExplanation={showExplanation}
            onCheck={checkAnswer}
            onNext={nextQuestion}
          />
        ) : (
          <div className="bg-red-900/50 rounded-xl p-8 text-center animate-pulse">
            <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
            <p className="mb-6">
              You scored {score} points and reached level {level}!
            </p>
            <button
              onClick={restartGame}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      {showReward && (
        <RewardModal type={rewardType} level={level} streak={streak} onClose={() => setShowReward(false)} />
      )}
    </div>
  )
}

"use client"

import { useEffect } from "react"
import { Trophy, Zap, Award, X } from "lucide-react"
import confetti from "canvas-confetti"

interface RewardModalProps {
  type: string
  level?: number
  streak?: number
  onClose: () => void
}

export function RewardModal({ type, level, streak, onClose }: RewardModalProps) {
  useEffect(() => {
    // Trigger confetti when modal opens
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.3 },
    })

    // Add escape key listener
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-b from-indigo-900 to-purple-900 rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl border border-indigo-500/30 relative animate-bounce-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>

        {type === "level" && (
          <div className="text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6">
              <Trophy size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Level Up!
            </h2>
            <p className="text-xl mb-4">You reached Level {level}!</p>
            <p className="text-gray-300 mb-6">
              Congratulations! You're making great progress. Keep going to unlock more challenges and rewards!
            </p>
            <div className="bg-indigo-800/50 rounded-lg p-4 mb-6">
              <h3 className="font-bold mb-2">New Rewards Unlocked:</h3>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>New badge: "Code Warrior"</span>
                </li>
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>+1 Hint available</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Continue
            </button>
          </div>
        )}

        {type === "streak" && (
          <div className="text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mb-6">
              <Zap size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
              {streak} Streak!
            </h2>
            <p className="text-xl mb-4">You're on fire!</p>
            <p className="text-gray-300 mb-6">
              Amazing work! You've answered {streak} questions correctly in a row. Keep the streak going for even more
              rewards!
            </p>
            <div className="bg-indigo-800/50 rounded-lg p-4 mb-6">
              <h3 className="font-bold mb-2">Streak Bonus:</h3>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>+25 XP Bonus</span>
                </li>
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>2x Points Multiplier (Next Question)</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Keep Going!
            </button>
          </div>
        )}

        {type === "complete" && (
          <div className="text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-6">
              <Award size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
              Quest Complete!
            </h2>
            <p className="text-xl mb-4">You've completed this learning path!</p>
            <p className="text-gray-300 mb-6">
              Fantastic job! You've mastered these concepts and are ready for more advanced challenges.
            </p>
            <div className="bg-indigo-800/50 rounded-lg p-4 mb-6">
              <h3 className="font-bold mb-2">Completion Rewards:</h3>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>Badge: "JavaScript Fundamentals Master"</span>
                </li>
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>+100 XP Bonus</span>
                </li>
                <li className="flex items-center">
                  <Award size={16} className="text-yellow-400 mr-2" />
                  <span>New path unlocked: "Advanced JavaScript"</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              View Results
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

import { Heart, Star, Zap, Trophy } from "lucide-react"

interface GameHeaderProps {
  score: number
  lives: number
  streak: number
  level: number
  xp: number
}

export function GameHeader({ score, lives, streak, level, xp }: GameHeaderProps) {
  // Calculate XP progress to next level (100 XP per level)
  const xpForCurrentLevel = (level - 1) * 100
  const xpProgress = ((xp - xpForCurrentLevel) / 100) * 100

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-indigo-800/50 rounded-xl p-4 backdrop-blur-sm shadow-lg">
      <div className="flex items-center mb-4 sm:mb-0">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-2xl font-bold shadow-lg">
            {level}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-purple-600 rounded-full px-2 py-1 text-xs font-bold flex items-center">
            <Trophy size={12} className="mr-1" />
            <span>LEVEL</span>
          </div>
        </div>

        <div className="ml-4">
          <div className="text-xs text-gray-300 mb-1">EXPERIENCE</div>
          <div className="w-32 h-3 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
          <div className="text-xs mt-1">
            {xp % 100}/{100} XP
          </div>
        </div>
      </div>

      <div className="flex space-x-4">
        <div className="stat-item">
          <div className="flex items-center text-yellow-400">
            <Star size={18} className="mr-1" />
            <span className="font-bold">{score}</span>
          </div>
          <div className="text-xs text-gray-300">POINTS</div>
        </div>

        <div className="stat-item">
          <div className="flex items-center text-red-400">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart key={i} size={18} className={`${i < lives ? "fill-red-400" : "text-gray-600"} mr-1`} />
            ))}
          </div>
          <div className="text-xs text-gray-300">LIVES</div>
        </div>

        <div className="stat-item">
          <div className="flex items-center text-blue-400">
            <Zap size={18} className="mr-1" />
            <span className="font-bold">{streak}</span>
          </div>
          <div className="text-xs text-gray-300">STREAK</div>
        </div>
      </div>
    </div>
  )
}

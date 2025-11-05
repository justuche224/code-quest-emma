export interface Question {
  id: number
  type: "mcq" | "fill-in-the-blank"
  difficulty: "easy" | "medium" | "hard"
  topic: string
  question?: string
  code: string
  options?: string[]
  correctAnswer: string
  explanation: string
  hint?: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  reward: string
}

export interface QuestData {
  title: string
  description: string
  difficulty: string
  xpReward: number
  estimatedTime: string
  questions: Question[]
  badges: Badge[]
  achievements: Achievement[]
}

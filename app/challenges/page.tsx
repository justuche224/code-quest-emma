import { DailyChallenge } from "@/components/daily-challenge"
import { CodeQuest } from "@/components/code-quest"

export default function ChallengesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Challenges</h1>
        <p className="text-gray-300">Test your skills with daily challenges and quizzes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DailyChallenge />
        <div>
          <h2 className="text-xl font-bold mb-4">Programming Quiz</h2>
          <CodeQuest />
        </div>
      </div>
    </div>
  )
}

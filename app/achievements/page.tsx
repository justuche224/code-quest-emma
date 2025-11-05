import { AchievementsShowcase } from "@/components/achievements-showcase"

export default function AchievementsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Achievements</h1>
        <p className="text-gray-300">Track your progress and unlock rewards</p>
      </div>
      <AchievementsShowcase />
    </div>
  )
}

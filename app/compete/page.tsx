import { Leaderboard } from "@/components/leaderboard"

export default function CompetePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Compete</h1>
        <p className="text-gray-300">See how you rank against other coders worldwide</p>
      </div>
      <Leaderboard />
    </div>
  )
}

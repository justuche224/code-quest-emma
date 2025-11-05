import { Dashboard } from "@/components/dashboard"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <Dashboard />
      </div>
    </main>
  )
}

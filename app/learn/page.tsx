import { LearningPath } from "@/components/learning-path"

export default function LearnPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Learning Paths</h1>
        <p className="text-gray-300">Structured courses to master programming concepts</p>
      </div>
      <LearningPath />
    </div>
  )
}

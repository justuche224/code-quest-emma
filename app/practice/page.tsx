import { CodePlayground } from "@/components/code-playground"

export default function PracticePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Code Playground</h1>
        <p className="text-gray-300">Practice coding in a safe, interactive environment</p>
      </div>
      <CodePlayground />
    </div>
  )
}

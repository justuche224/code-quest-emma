import { CodeVisualization } from "@/components/code-visualization"

export default function VisualizePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Algorithm Visualizer</h1>
        <p className="text-gray-300">Watch algorithms come to life with step-by-step visualization</p>
      </div>
      <CodeVisualization />
    </div>
  )
}

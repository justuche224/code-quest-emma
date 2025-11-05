"use client"

import { useState, useEffect, useRef } from "react"
import { Play, Pause, SkipBack, SkipForward, Code } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { CodeEditor } from "@/components/code-editor"

export function CodeVisualization() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [speed, setSpeed] = useState(1)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const codeExample = `// Array sorting visualization
let array = [5, 3, 8, 1, 2, 7, 4, 6];

// Bubble sort algorithm
for (let i = 0; i < array.length; i++) {
  for (let j = 0; j < array.length - i - 1; j++) {
    // Compare adjacent elements
    if (array[j] > array[j + 1]) {
      // Swap elements
      let temp = array[j];
      array[j] = array[j + 1];
      array[j + 1] = temp;
    }
  }
}`

  // Visualization steps (in a real app, these would be generated from code analysis)
  const steps = [
    { line: 2, description: "Initialize an unsorted array", state: "[5, 3, 8, 1, 2, 7, 4, 6]" },
    { line: 5, description: "Start outer loop with i = 0", state: "[5, 3, 8, 1, 2, 7, 4, 6]" },
    { line: 6, description: "Start inner loop with j = 0", state: "[5, 3, 8, 1, 2, 7, 4, 6]" },
    { line: 8, description: "Compare array[0] and array[1]: 5 > 3", state: "[5, 3, 8, 1, 2, 7, 4, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 8, 1, 2, 7, 4, 6]" },
    { line: 6, description: "Continue inner loop with j = 1", state: "[3, 5, 8, 1, 2, 7, 4, 6]" },
    { line: 8, description: "Compare array[1] and array[2]: 5 < 8", state: "[3, 5, 8, 1, 2, 7, 4, 6]" },
    { line: 6, description: "Continue inner loop with j = 2", state: "[3, 5, 8, 1, 2, 7, 4, 6]" },
    { line: 8, description: "Compare array[2] and array[3]: 8 > 1", state: "[3, 5, 8, 1, 2, 7, 4, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 1, 8, 2, 7, 4, 6]" },
    { line: 6, description: "Continue inner loop with j = 3", state: "[3, 5, 1, 8, 2, 7, 4, 6]" },
    { line: 8, description: "Compare array[3] and array[4]: 8 > 2", state: "[3, 5, 1, 8, 2, 7, 4, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 1, 2, 8, 7, 4, 6]" },
    { line: 6, description: "Continue inner loop with j = 4", state: "[3, 5, 1, 2, 8, 7, 4, 6]" },
    { line: 8, description: "Compare array[4] and array[5]: 8 > 7", state: "[3, 5, 1, 2, 8, 7, 4, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 1, 2, 7, 8, 4, 6]" },
    { line: 6, description: "Continue inner loop with j = 5", state: "[3, 5, 1, 2, 7, 8, 4, 6]" },
    { line: 8, description: "Compare array[5] and array[6]: 8 > 4", state: "[3, 5, 1, 2, 7, 8, 4, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 1, 2, 7, 4, 8, 6]" },
    { line: 6, description: "Continue inner loop with j = 6", state: "[3, 5, 1, 2, 7, 4, 8, 6]" },
    { line: 8, description: "Compare array[6] and array[7]: 8 > 6", state: "[3, 5, 1, 2, 7, 4, 8, 6]" },
    { line: 10, description: "Swap elements", state: "[3, 5, 1, 2, 7, 4, 6, 8]" },
    { line: 5, description: "Continue outer loop with i = 1", state: "[3, 5, 1, 2, 7, 4, 6, 8]" },
    // More steps would follow for the complete sort
    { line: 14, description: "Sorting complete", state: "[1, 2, 3, 4, 5, 6, 7, 8]" },
  ]

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      timerRef.current = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
      }, 1000 / speed)
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false)
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [isPlaying, currentStep, speed, steps.length])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  const handleStepForward = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleStepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Code className="text-purple-400 mr-2" />
          <h2 className="text-xl font-bold">Algorithm Visualization</h2>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-300">Speed:</span>
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="bg-indigo-900/50 border border-indigo-700 rounded px-2 py-1 text-sm"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium mb-2">Code</h3>
          <div className="relative">
            <CodeEditor code={codeExample} readOnly={true} />
            {currentStep < steps.length && (
              <div
                className="absolute left-0 w-full h-6 bg-yellow-500/20 border-l-2 border-yellow-500 pointer-events-none"
                style={{ top: `${(steps[currentStep].line - 1) * 24 + 32}px` }}
              ></div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-2">Visualization</h3>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 h-[calc(100%-28px)]">
            <div className="mb-6">
              <h4 className="text-sm text-gray-400 mb-1">Current Step</h4>
              <p className="text-lg font-medium mb-4">
                {currentStep < steps.length ? steps[currentStep].description : "Complete"}
              </p>

              <h4 className="text-sm text-gray-400 mb-1">Array State</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {currentStep < steps.length &&
                  steps[currentStep].state
                    .slice(1, -1)
                    .split(", ")
                    .map((num, index) => (
                      <div
                        key={index}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg font-mono text-lg
                      ${
                        index ===
                        Number.parseInt(steps[currentStep].description.split("array[")[1]?.split("]")[0] || "-1")
                          ? "bg-yellow-500/50 border border-yellow-500"
                          : "bg-indigo-800/50 border border-indigo-700"
                      }`}
                      >
                        {num}
                      </div>
                    ))}
              </div>
            </div>

            <div className="mt-auto">
              <Slider
                value={[currentStep]}
                max={steps.length - 1}
                step={1}
                onValueChange={(value) => setCurrentStep(value[0])}
                className="mb-4"
              />

              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-400">
                  Step {currentStep + 1} of {steps.length}
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="icon" onClick={handleReset}>
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleStepBackward}>
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button onClick={handlePlayPause} className={isPlaying ? "bg-amber-600" : "bg-green-600"}>
                    {isPlaying ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
                    {isPlaying ? "Pause" : "Play"}
                  </Button>
                  <Button variant="outline" size="icon" onClick={handleStepForward}>
                    <SkipForward className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

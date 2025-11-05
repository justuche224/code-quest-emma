"use client"

import { useState } from "react"
import { CodeEditor } from "@/components/code-editor"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, ArrowRight, Lightbulb } from "lucide-react"
import type { Question } from "@/types/question"

interface QuestionCardProps {
  question: Question
  userAnswer: string
  setUserAnswer: (answer: string) => void
  isCorrect: boolean | null
  showExplanation: boolean
  onCheck: () => void
  onNext: () => void
}

export function QuestionCard({
  question,
  userAnswer,
  setUserAnswer,
  isCorrect,
  showExplanation,
  onCheck,
  onNext,
}: QuestionCardProps) {
  const [showHint, setShowHint] = useState(false)
  const [hintUsed, setHintUsed] = useState(false)

  const handleHint = () => {
    setShowHint(true)
    setHintUsed(true)
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold mr-2 ${
              question.difficulty === "easy"
                ? "bg-green-500/20 text-green-300"
                : question.difficulty === "medium"
                  ? "bg-yellow-500/20 text-yellow-300"
                  : "bg-red-500/20 text-red-300"
            }`}
          >
            {question.difficulty.toUpperCase()}
          </span>
          <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-bold">
            {question.topic}
          </span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleHint}
          disabled={hintUsed || showExplanation}
          className="text-yellow-300 hover:text-yellow-100 hover:bg-yellow-500/20"
        >
          <Lightbulb size={16} className="mr-1" />
          Hint
        </Button>
      </div>

      <h3 className="text-xl font-bold mb-4">{question.question || `Question ${question.id}`}</h3>

      {question.code && (
        <div className="mb-6">
          <CodeEditor code={question.code} readOnly={true} />
        </div>
      )}

      {showHint && (
        <div className="mb-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start">
          <Lightbulb size={20} className="text-yellow-400 mr-2 mt-1 flex-shrink-0" />
          <p className="text-yellow-200 text-sm">
            {question.type === "mcq"
              ? "Look carefully at how the code executes step by step."
              : "Think about what should be returned from this arrow function."}
          </p>
        </div>
      )}

      {question.type === "mcq" && (
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <div
              key={index}
              onClick={() => !showExplanation && setUserAnswer(option)}
              className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                showExplanation
                  ? option === question.correctAnswer
                    ? "bg-green-500/20 border border-green-500"
                    : option === userAnswer
                      ? "bg-red-500/20 border border-red-500"
                      : "bg-gray-800/50 border border-gray-700"
                  : userAnswer === option
                    ? "bg-purple-500/30 border border-purple-500"
                    : "bg-gray-800/50 border border-gray-700 hover:bg-gray-700/50"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                    showExplanation
                      ? option === question.correctAnswer
                        ? "bg-green-500 text-white"
                        : option === userAnswer && option !== question.correctAnswer
                          ? "bg-red-500 text-white"
                          : "bg-gray-700 text-gray-300"
                      : userAnswer === option
                        ? "bg-purple-500 text-white"
                        : "bg-gray-700 text-gray-300"
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="font-mono">{option}</span>

                {showExplanation && option === question.correctAnswer && (
                  <CheckCircle size={20} className="ml-auto text-green-500" />
                )}

                {showExplanation && option === userAnswer && option !== question.correctAnswer && (
                  <XCircle size={20} className="ml-auto text-red-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {question.type === "fill-in-the-blank" && (
        <div className="mb-6">
          <div className="bg-gray-800/70 p-4 rounded-lg border border-gray-700">
            <div className="font-mono mb-2">{question.code.split("___")[0]}</div>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showExplanation}
              className={`w-full bg-gray-900 border ${
                showExplanation
                  ? isCorrect
                    ? "border-green-500 bg-green-500/10"
                    : "border-red-500 bg-red-500/10"
                  : "border-purple-500"
              } rounded p-2 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500`}
              placeholder="Type your answer here..."
            />
            <div className="font-mono mt-2">{question.code.split("___")[1]}</div>
          </div>
        </div>
      )}

      {showExplanation ? (
        <div className="mb-6">
          <div
            className={`p-4 rounded-lg ${
              isCorrect ? "bg-green-500/20 border border-green-500" : "bg-red-500/20 border border-red-500"
            }`}
          >
            <div className="flex items-start">
              {isCorrect ? (
                <CheckCircle size={24} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
              ) : (
                <XCircle size={24} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
              )}
              <div>
                <h4 className="font-bold text-lg mb-2">{isCorrect ? "Correct!" : "Not quite right"}</h4>
                <p className="text-gray-300">{question.explanation}</p>
                {!isCorrect && question.type === "fill-in-the-blank" && (
                  <p className="mt-2 font-mono bg-gray-800/50 p-2 rounded">
                    Correct answer: <span className="text-green-400">{question.correctAnswer}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex justify-between">
        {!showExplanation ? (
          <Button
            onClick={onCheck}
            disabled={!userAnswer}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            Check Answer
          </Button>
        ) : (
          <Button
            onClick={onNext}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
          >
            Next Question <ArrowRight size={16} className="ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}

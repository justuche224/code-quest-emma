"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { SyntaxHighlighter } from "@/components/syntax-highlighter"

interface CodeEditorProps {
  code: string
  onChange?: (code: string) => void
  readOnly?: boolean
  language?: string
}

export function CodeEditor({ code, onChange, readOnly = false, language = "javascript" }: CodeEditorProps) {
  const [value, setValue] = useState(code)

  useEffect(() => {
    setValue(code)
  }, [code])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    setValue(newValue)
    onChange?.(newValue)
  }

  return (
    <div className="relative font-mono text-sm rounded-lg overflow-hidden bg-gray-900 border border-gray-700">
      <div className="absolute top-0 right-0 bg-gray-800 px-2 py-1 text-xs text-gray-400 rounded-bl">
        {language === "javascript" ? "JavaScript" : language}
      </div>
      <div className="p-4 pt-8 overflow-x-auto">
        <SyntaxHighlighter code={value} language={language} />
      </div>
      {!readOnly && (
        <textarea
          value={value}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-text p-4 pt-8 font-mono resize-none"
          spellCheck="false"
        />
      )}
    </div>
  )
}

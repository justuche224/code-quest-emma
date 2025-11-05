"use client"

import { useState } from "react"
import { CodeEditor } from "@/components/code-editor"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Save, Share, Download, Trash } from "lucide-react"

export function CodePlayground() {
  const [code, setCode] = useState(`// Welcome to Code Playground!
// Write your JavaScript code here and see the results instantly.

function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Coder"));

// Try creating a loop:
for (let i = 0; i < 5; i++) {
  console.log(\`Count: \${i}\`);
}`)

  const [output, setOutput] = useState("")
  const [language, setLanguage] = useState("javascript")
  const [savedSnippets, setSavedSnippets] = useState([
    { id: 1, name: "Hello World", language: "javascript" },
    { id: 2, name: "Fibonacci", language: "javascript" },
  ])

  const handleRunCode = () => {
    // In a real implementation, we would use a secure way to evaluate code
    // This is just for demonstration
    try {
      // Create a mock console.log
      let result = ""
      const mockConsole = {
        log: (...args: any[]) => {
          result += args.join(" ") + "\n"
        },
      }

      // Replace console.log in the code with our mock
      const modifiedCode = code.replace(/console\.log/g, "mockConsole.log")

      // Execute the code in a new Function context with our mock console
      new Function("mockConsole", modifiedCode)(mockConsole)

      setOutput(result || "Code executed successfully with no output.")
    } catch (error) {
      setOutput(`Error: ${(error as Error).message}`)
    }
  }

  const handleSaveSnippet = () => {
    // In a real app, we would save to a database
    alert("Code snippet saved!")
  }

  return (
    <div className="bg-indigo-800/30 rounded-xl p-6 backdrop-blur-sm shadow-lg border border-indigo-700/50">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Code Playground</h2>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={handleSaveSnippet}>
            <Save className="h-4 w-4 mr-1" /> Save
          </Button>
          <Button variant="outline" size="sm">
            <Share className="h-4 w-4 mr-1" /> Share
          </Button>
        </div>
      </div>

      <Tabs defaultValue="editor" className="mb-6">
        <TabsList className="mb-4">
          <TabsTrigger value="editor">Editor</TabsTrigger>
          <TabsTrigger value="snippets">Saved Snippets</TabsTrigger>
        </TabsList>

        <TabsContent value="editor">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <div className="flex space-x-2">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                  </select>
                </div>
                <Button onClick={handleRunCode} size="sm" className="bg-green-600 hover:bg-green-700">
                  <Play className="h-4 w-4 mr-1" /> Run
                </Button>
              </div>
              <CodeEditor code={code} onChange={setCode} readOnly={false} language={language} />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-medium">Output</h3>
                <Button variant="ghost" size="sm" onClick={() => setOutput("")}>
                  <Trash className="h-4 w-4 mr-1" /> Clear
                </Button>
              </div>
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 h-[calc(100%-32px)] overflow-auto font-mono text-sm whitespace-pre-wrap">
                {output || "Run your code to see output here..."}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="snippets">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedSnippets.map((snippet) => (
              <div
                key={snippet.id}
                className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">{snippet.name}</h3>
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full text-xs">
                    {snippet.language}
                  </span>
                </div>
                <div className="flex justify-end mt-4 space-x-2">
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="bg-gray-800/30 border border-dashed border-gray-700 rounded-lg p-4 flex items-center justify-center h-32">
              <Button variant="ghost">+ New Snippet</Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

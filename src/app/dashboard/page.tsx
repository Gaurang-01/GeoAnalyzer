"use client"

import { useState } from "react"

export default function DashboardPage() {
  const [url, setUrl] = useState("")
  const [question, setQuestion] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    setLoading(true)

    const res = await fetch("/api/geo/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        urls: [url],      // IMPORTANT: array
        query: question,  // IMPORTANT: matches route.ts
      }),
    })

    const data = await res.json()
    setResult(data)
    setLoading(false)
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">GEO Analyzer Dashboard</h1>

      <input
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        placeholder="Ask AI (optional)"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        onClick={handleAnalyze}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && (
        <pre className="bg-gray-900 text-white p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  )
}

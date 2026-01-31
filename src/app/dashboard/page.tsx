"use client"

import { useState } from "react"

export default function DashboardPage() {
  const [mainUrl, setMainUrl] = useState("")
  const [competitors, setCompetitors] = useState("")
  const [question, setQuestion] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    setLoading(true)

    // merge all URLs
    const competitorList = competitors
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean)

    const urls = [mainUrl, ...competitorList]

    const res = await fetch("/api/geo/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        urls,
        query: question,
      }),
    })

    const data = await res.json()
    setResult(data)
    setLoading(false)
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">GEO Analyzer Dashboard</h1>

      {/* MAIN URL */}
      <input
        placeholder="Your URL (your page)"
        value={mainUrl}
        onChange={(e) => setMainUrl(e.target.value)}
        className="border p-2 w-full rounded"
      />

      {/* COMPETITORS */}
      <textarea
        placeholder="Competitor URLs (one per line)"
        value={competitors}
        onChange={(e) => setCompetitors(e.target.value)}
        className="border p-2 w-full rounded h-28"
      />

      {/* QUESTION */}
      <input
        placeholder="Ask AI (optional)"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="border p-2 w-full rounded"
      />

      {/* BUTTON */}
      <button
        onClick={handleAnalyze}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {/* RAW RESULT (debug) */}
      {result && (
        <pre className="bg-gray-900 text-white p-4 rounded text-xs overflow-x-auto">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}

      {/* 🔥 COMPARISON TABLE */}
      {result?.comparison && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Competitor Comparison</h2>

          <table className="border w-full text-sm">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="p-2">URL</th>
                <th>H1</th>
                <th>H2</th>
                <th>H3</th>
                <th>Words</th>
              </tr>
            </thead>

            <tbody>
              {result.comparison.map((row: any, i: number) => (
                <tr key={i} className="border text-center">
                  <td className="p-2 text-left">{row.url}</td>
                  <td>{row.h1}</td>
                  <td>{row.h2}</td>
                  <td>{row.h3}</td>
                  <td>{row.words}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

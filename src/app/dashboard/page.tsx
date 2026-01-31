"use client"

import { useState } from "react"
import UrlInput from "@/components/geo/url-input"

export default function DashboardPage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async (payload: any) => {
    setLoading(true)

    // mock result for now
    setTimeout(() => {
      setResult({
        answer: "AI answer will appear here",
        structure: { headings: ["H1", "H2"] },
        recommendations: [
          "Add FAQ section",
          "Add step-by-step guide",
          "Improve content depth",
        ],
      })
      setLoading(false)
    }, 800)
  }

  return (
    <div className="p-10 space-y-10">

      <h1 className="text-3xl font-bold">GEO Analyzer Dashboard</h1>

      <UrlInput onSubmit={handleAnalyze} />

      {loading && <p>Analyzing... 🤖</p>}

      {result && (
        <>
          <div className="border p-6 rounded-lg">
            <h2 className="font-semibold mb-2">AI Answer</h2>
            {result.answer}
          </div>

          <div className="border p-6 rounded-lg">
            <h2 className="font-semibold mb-2">Structure</h2>
            <pre>{JSON.stringify(result.structure, null, 2)}</pre>
          </div>

          <div className="border p-6 rounded-lg">
            <h2 className="font-semibold mb-2">Recommendations</h2>
            <ul className="list-disc ml-6">
              {result.recommendations.map((r: string, i: number) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

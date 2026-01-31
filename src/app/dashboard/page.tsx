"use client"

import { useState } from "react"

// Helper to detect format for the "Synthesis Screen" 
const detectFormat = (text: string) => {
  if (!text) return "Unknown"
  if (text.includes("1.") && text.includes("2.")) return "Step-by-Step / Ordered List"
  if (text.includes("•") || text.includes("- ")) return "Bullet List"
  if (text.length < 200) return "Direct Definition / Summary"
  return "Long-form Paragraph"
}

export default function DashboardPage() {
  const [mainUrl, setMainUrl] = useState("")
  const [competitors, setCompetitors] = useState("")
  const [question, setQuestion] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    setLoading(true)
    setResult(null)

    const competitorList = competitors.split("\n").map((u) => u.trim()).filter(Boolean)

    try {
      const res = await fetch("/api/geo/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          urls: [mainUrl],
          competitors: competitorList,
          query: question,
        }),
      })
      const data = await res.json()
      setResult(data)
    } catch (e) {
      alert("Analysis failed. Please check your URLs.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-900">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-black">GEO Optimizer Platform</h1>
          <p className="text-gray-500">Hackathon Solution for Generative Engine Optimization</p>
        </div>

        {/* INPUT SECTION [cite: 107] */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Target URL</label>
              <input
                placeholder="https://yourwebsite.com/blog/topic"
                value={mainUrl}
                onChange={(e) => setMainUrl(e.target.value)}
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Target Question / Keyword</label>
              <input
                placeholder="e.g., 'How to optimize for GEO?'"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Competitor URLs (One per line)</label>
            <textarea
              placeholder="https://competitor1.com&#10;https://competitor2.com"
              value={competitors}
              onChange={(e) => setCompetitors(e.target.value)}
              className="w-full border p-3 rounded-lg h-32 focus:ring-2 focus:ring-black outline-none resize-none"
            />
          </div>
          
          <div className="md:col-span-2">
            <button
              onClick={handleAnalyze}
              disabled={loading || !mainUrl}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                loading ? "bg-gray-400" : "bg-black hover:bg-gray-800"
              }`}
            >
              {loading ? "Analyzing Content Signals..." : "Run GEO Analysis"}
            </button>
          </div>
        </div>

        {/* RESULTS AREA */}
        {result && (
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* 1. SYNTHESIS SCREEN  */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    🤖 Generative AI Synthesis
                  </h2>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                    {detectFormat(result.answer)}
                  </span>
                </div>
                
                <div className="prose prose-sm max-w-none bg-gray-50 p-4 rounded-lg border border-gray-100">
                   {/* Displaying the raw answer as per [cite: 123] */}
                   {result.answer ? (
                     <div className="whitespace-pre-wrap">{result.answer}</div>
                   ) : (
                     <p className="text-gray-400 italic">No AI answer generated.</p>
                   )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-sm">
                   <div>
                     <span className="text-gray-500 block">Identified Intent</span>
                     <span className="font-medium capitalize">{question || "General Inquiry"}</span>
                   </div>
                   <div>
                     <span className="text-gray-500 block">Structure Preference</span>
                     <span className="font-medium">{detectFormat(result.answer).split(" ")[0]} Content</span>
                   </div>
                </div>
              </div>

              {/* 3. OPTIMIZATION RECOMMENDATIONS  */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  ⚡ GEO Recommendations
                </h2>
                <div className="space-y-3">
                  {result.comparison?.recommendations?.map((rec: string, i: number) => (
                    <div key={i} className="flex gap-3 p-3 bg-yellow-50 text-yellow-900 rounded-lg border border-yellow-100">
                      <span className="text-xl">💡</span>
                      <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: rec.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. ANALYSIS LAYER & METRICS [cite: 139] */}
            <div className="space-y-6">
              
              {/* Your Stats */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Content Signals</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-gray-50 rounded">
                    <div className="text-2xl font-bold">{result.userStructure?.[0]?.wordCount || 0}</div>
                    <div className="text-xs text-gray-500">Word Count</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded">
                    <div className="text-2xl font-bold">{result.userStructure?.[0]?.h2?.length || 0}</div>
                    <div className="text-xs text-gray-500">H2 Headers</div>
                  </div>
                </div>
              </div>

              {/* Missing Topics [cite: 145] */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                 <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Content Gaps</h3>
                 <div className="space-y-2">
                   {result.comparison?.missingH2?.length > 0 ? (
                     result.comparison.missingH2.map((h: string, i: number) => (
                       <div key={i} className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded border border-red-100">
                         MISSING: {h}
                       </div>
                     ))
                   ) : (
                     <div className="text-xs text-green-600 bg-green-50 p-2 rounded">No major H2 gaps detected!</div>
                   )}
                 </div>
              </div>

              {/* Competitor Table [cite: 117] */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Competitor Benchmarks</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b text-gray-500">
                        <th className="pb-2">URL</th>
                        <th className="pb-2 text-right">Words</th>
                        <th className="pb-2 text-right">H2</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.comparison?.table?.map((row: any, i: number) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="py-2 truncate max-w-[100px]" title={row.url}>
                            {row.url.replace(/^https?:\/\//, '').split('/')[0]}
                          </td>
                          <td className="py-2 text-right font-mono">{row.words}</td>
                          <td className="py-2 text-right font-mono">{row.h2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  )
}
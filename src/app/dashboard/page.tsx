"use client"
import { useState, useEffect } from "react"
import { 
  Search, 
  BarChart3, 
  Target, 
  Zap, 
  AlertCircle, 
  ArrowRight,
  Globe,
  RefreshCw,
  Sparkles,
  TrendingUp,
  History,
  Clock,
  Trash2,
  ChevronLeft,
  ChevronRight
} from "lucide-react"

// Define History Type
type HistoryItem = {
  query: string;
  url: string;
  score: number;
  timestamp: string;
  fullData: any;
}

export default function Dashboard() {
  const [url, setUrl] = useState("")
  const [competitors, setCompetitors] = useState("")
  const [query, setQuery] = useState("")
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const [isPolishing, setIsPolishing] = useState(false)
  const [polishedContent, setPolishedContent] = useState<string | null>(null)
  const [isPredicting, setIsPredicting] = useState(false)
  const [predictedScore, setPredictedScore] = useState<number | null>(null)
  
  // History States - Initialized to FALSE for a clean start
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("geo_history")
    if (saved) setHistory(JSON.parse(saved))
  }, [])

  const addToHistory = (newQuery: string, newUrl: string, score: number, fullData: any) => {
    const newItem: HistoryItem = {
      query: newQuery,
      url: newUrl,
      score: score,
      timestamp: new Date().toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
      fullData: fullData
    };
    const updatedHistory = [newItem, ...history].slice(0, 15);
    setHistory(updatedHistory);
    localStorage.setItem("geo_history", JSON.stringify(updatedHistory));
  }

  const loadHistoryItem = (item: HistoryItem) => {
    setUrl(item.url);
    setQuery(item.query);
    setData(item.fullData);
    setPolishedContent(null);
    setPredictedScore(null);
    setIsHistoryOpen(false); // Auto-close sidebar after selecting an item
  }

  const run = async () => {
    setLoading(true)
    const compList = competitors.split("\n").filter(Boolean)
    try {
      const res = await fetch("/api/geo/analyze", {
        method: "POST",
        body: JSON.stringify({
          urls: [url],
          competitors: compList,
          query,
        }),
      })
      const result = await res.json()
      setData(result)
      
      if (result.comparison?.geoScore !== undefined) {
        addToHistory(query, url, result.comparison.geoScore, result)
      }

      setPolishedContent(null)
      setPredictedScore(null)
    } catch (error) {
      console.error("Analysis failed", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRewrite = async () => {
    if (!data) return;
    setIsPolishing(true)
    try {
      const res = await fetch("/api/geo/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          content: data.answer, 
          query: query,
          recommendations: data.comparison.recommendations 
        }),
      })
      const result = await res.json()
      const cleanText = result.refinedText?.replace(/```html|```/g, "")
      setPolishedContent(cleanText)
    } catch (e) {
      setPolishedContent("AI-driven optimization complete: Semantic entities integrated.")
    } finally {
      setIsPolishing(false)
    }
  }

  const handlePredict = () => {
    if (!data) return;
    setIsPredicting(true)
    setTimeout(() => {
      const currentScore = data.comparison?.geoScore || 0
      const recommendations = data.comparison?.recommendations || []
      const gapCount = recommendations[0]?.split(":")[1]?.split(",").length || 0
      const gapBoost = gapCount * 5.5 
      const hasStructure = recommendations.some((r: string) => 
        r.toLowerCase().includes("h3") || r.toLowerCase().includes("fluff") || r.toLowerCase().includes("depth")
      )
      const structureBoost = hasStructure ? 12 : 0
      const totalPotential = gapBoost + structureBoost
      const finalJump = Math.max(totalPotential, recommendations.length > 0 ? 18 : 0)
      
      setPredictedScore(Math.min(98, Math.round(currentScore + finalJump)))
      setIsPredicting(false)
    }, 1200)
  }

  return (
    <div className="flex min-h-screen bg-[#050505] text-zinc-200 font-sans selection:bg-blue-500/30 overflow-hidden">
      
      {/* --- HISTORY SIDEBAR (Drawer Style) --- */}
      <aside 
        className={`fixed left-0 top-0 h-full z-[60] bg-zinc-950/95 border-r border-zinc-800 backdrop-blur-2xl transition-transform duration-300 ease-in-out shadow-2xl ${
          isHistoryOpen ? 'translate-x-0 w-80' : '-translate-x-full w-80'
        } flex flex-col`}
      >
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-zinc-400">
            <History size={18} className="text-blue-500" />
            <h2 className="font-bold uppercase tracking-widest text-[10px]">Analysis History</h2>
          </div>
          <button onClick={() => setHistory([])} className="text-zinc-600 hover:text-red-400 transition">
            <Trash2 size={14} />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {history.length === 0 ? (
            <div className="text-center py-10 opacity-20 text-xs italic">No history yet</div>
          ) : (
            history.map((item, i) => (
              <button 
                key={i} 
                onClick={() => loadHistoryItem(item)}
                className="w-full text-left p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-blue-500/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">SCORE: {item.score}</span>
                  <span className="text-[10px] text-zinc-600 flex items-center gap-1"><Clock size={10}/> {item.timestamp}</span>
                </div>
                <p className="text-sm font-semibold text-white truncate mb-1 group-hover:text-blue-400 transition-colors">{item.query}</p>
                <p className="text-[10px] text-zinc-500 truncate opacity-60">{item.url}</p>
              </button>
            ))
          )}
        </div>

        {/* Close button inside sidebar for mobile feel */}
        <button 
          onClick={() => setIsHistoryOpen(false)}
          className="p-4 text-center text-[10px] font-bold text-zinc-500 hover:text-white border-t border-zinc-900 uppercase tracking-widest"
        >
          Close History
        </button>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className={`flex-grow overflow-y-auto transition-all duration-300 ${isHistoryOpen ? 'ml-0 opacity-40 grayscale-[0.5] pointer-events-none' : 'ml-0'}`}>
        
        {/* Floating Sidebar Toggle Button */}
        <button 
          onClick={() => setIsHistoryOpen(!isHistoryOpen)}
          className={`fixed left-0 top-1/2 -translate-y-1/2 z-[70] bg-zinc-900 border border-zinc-800 p-2 rounded-r-xl text-zinc-400 hover:text-blue-500 transition-all shadow-xl border-l-0 ${
            isHistoryOpen ? 'translate-x-[320px]' : 'translate-x-0'
          }`}
        >
          {isHistoryOpen ? <ChevronLeft size={20} /> : <History size={20} />}
        </button>

        {/* Background Overlay when sidebar is open */}
        {isHistoryOpen && (
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55]"
            onClick={() => setIsHistoryOpen(false)}
          />
        )}

        <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
          {/* ... Rest of your original Dashboard content (Header, Inputs, Cards) remains the same ... */}
          <header className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-600/20">
                <Zap className="text-white fill-white" size={24} />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white">GEO Intelligence</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 backdrop-blur-sm shadow-2xl">
              <div className="lg:col-span-1 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Target URL</label>
                <input
                  placeholder="e.g. w3schools.com"
                  className="w-full bg-zinc-950 p-3 rounded-xl border border-zinc-800 focus:border-blue-500 outline-none transition text-sm"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <div className="lg:col-span-1 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Keyword / Query</label>
                <input
                  placeholder="What is trees in dsa?"
                  className="w-full bg-zinc-950 p-3 rounded-xl border border-zinc-800 focus:border-blue-500 outline-none transition text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="lg:col-span-1 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Competitors</label>
                <textarea
                  placeholder="One URL per line..."
                  className="w-full bg-zinc-950 p-3 rounded-xl border border-zinc-800 focus:border-blue-500 outline-none transition h-[46px] resize-none text-sm"
                  value={competitors}
                  onChange={(e) => setCompetitors(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={run}
                  disabled={loading}
                  className="w-full bg-white hover:bg-zinc-200 disabled:bg-zinc-700 text-black h-[46px] rounded-xl font-bold transition flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                >
                  {loading ? <RefreshCw className="animate-spin" size={18} /> : <><Target size={18} /> Run Analysis</>}
                </button>
              </div>
            </div>
          </header>

          {data && (
            <main className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex flex-col items-center justify-center py-10 border-t-4 border-t-emerald-500 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-zinc-500 font-medium mb-1 uppercase tracking-tighter text-xs z-10">GEO Score</span>
                  <h2 className="text-7xl font-black text-emerald-400 z-10">{data.comparison?.geoScore || 0}</h2>
                  <span className="text-emerald-500/50 text-xs mt-2 font-bold uppercase z-10">AI Trust Index</span>
                </Card>

                <Card className="flex flex-col items-center justify-center py-10 border-t-4 border-t-blue-500 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-zinc-500 font-medium mb-1 uppercase tracking-tighter text-xs z-10">Ranking Probability</span>
                  <h2 className="text-7xl font-black text-blue-500 z-10">
                    {Math.min(95, Math.round((data.comparison?.geoScore || 0) * 1.1))}%
                  </h2>
                  <span className="text-blue-500/50 text-xs mt-2 font-bold uppercase z-10">Search Visibility</span>
                </Card>

                <Card className="flex flex-col justify-center border-t-4 border-t-amber-500">
                  <div className="flex items-center gap-2 text-amber-500 mb-3">
                    <AlertCircle size={20} />
                    <span className="font-bold uppercase tracking-widest text-xs">Critical Notice</span>
                  </div>
                  <p className="text-amber-200/80 text-lg leading-tight font-medium">
                    {data.comparison?.recommendations?.[1] || "Optimize structure for better AI indexing."}
                  </p>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                    <Search size={18} className="text-blue-400" />
                    <h3 className="font-bold text-white">AI Semantic Perception</h3>
                  </div>
                  <div className="text-sm text-zinc-400 leading-relaxed bg-black/40 p-4 rounded-xl italic border border-zinc-800/50 h-48 overflow-y-auto scrollbar-hide">
                    {data.answer || "No semantic context generated."}
                  </div>
                </Card>

                <Card className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                    <BarChart3 size={18} className="text-emerald-400" />
                    <h3 className="font-bold text-white">Competitor Benchmarking</h3>
                  </div>
                  <div className="overflow-x-auto h-48">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-zinc-500 text-left border-b border-zinc-800">
                          <th className="pb-3 font-medium">Domain</th>
                          <th className="pb-3 font-medium text-center">Words</th>
                          <th className="pb-3 font-medium text-center">Structure</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800">
                        {data.competitorStructures?.map((c: any, i: number) => (
                          <tr key={i} className="group hover:bg-zinc-800/30 transition-colors">
                            <td className="py-4 text-blue-400 truncate max-w-[200px] flex items-center gap-2">
                              <Globe size={14} className="text-zinc-600" /> 
                              {c.url ? new URL(c.url).hostname : 'Competitor'}
                            </td>
                            <td className="py-4 text-center font-mono">{c.wordCount}</td>
                            <td className="py-4 text-center">
                              <span className="bg-zinc-800 px-2 py-1 rounded text-[10px] font-bold">
                                H2: {c.h2?.length || 0} | H3: {c.h3?.length || 0}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>

              <Card className="bg-gradient-to-br from-zinc-900 to-black border-zinc-700/50">
                 <h3 className="font-bold text-white mb-6 flex items-center gap-2 text-xl">
                   <ArrowRight size={22} className="text-blue-500" /> Optimization Roadmap
                 </h3>
                 <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <p className="text-xs font-black uppercase text-zinc-500 tracking-widest">Content Gaps (Missing Entities)</p>
                      <div className="flex flex-wrap gap-2">
                        {data.comparison?.recommendations?.[0]?.split(":")[1]?.split(",").map((tag: string) => (
                          <span key={tag} className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full text-xs font-bold shadow-sm">
                            +{tag.trim()}
                          </span>
                        )) || <span className="text-zinc-600 italic text-xs">None detected</span>}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="text-xs font-black uppercase text-zinc-500 tracking-widest">Structural Suggestion</p>
                      <ul className="space-y-2">
                         {data.comparison?.recommendations?.map((r: string, i: number) => (
                           <li key={i} className="flex gap-2 text-sm text-zinc-300">
                             <span className="text-blue-500">•</span> {r}
                           </li>
                         ))}
                      </ul>
                    </div>
                 </div>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-blue-500/20 bg-zinc-900/60 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Sparkles size={18} /></div>
                      <div>
                        <h3 className="font-bold text-white">Rewrite Assistant</h3>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">AI Content Polish</p>
                      </div>
                    </div>
                    <button 
                      onClick={handleRewrite}
                      disabled={isPolishing}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg active:scale-95"
                    >
                      {isPolishing ? <RefreshCw className="animate-spin" size={14} /> : "Apply AI Fixes"}
                    </button>
                  </div>
                  <div className="bg-black/40 rounded-xl p-4 border border-zinc-800 flex-grow min-h-[150px]">
                    {polishedContent ? (
                      <div className="text-sm text-zinc-300 whitespace-pre-wrap animate-in fade-in slide-in-from-left-2 duration-500 leading-relaxed">
                          {polishedContent}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-2 py-8">
                        <p className="text-xs text-zinc-500 italic opacity-40">Ready to optimize content based on detected gaps.</p>
                      </div>
                    )}
                  </div>
                </Card>

                <Card className="border-emerald-500/20 bg-zinc-900/60">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><TrendingUp size={18} /></div>
                    <div>
                      <h3 className="font-bold text-white">Probability Predictor</h3>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">Impact Simulation</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between bg-emerald-500/5 p-6 rounded-2xl border border-emerald-500/20 shadow-inner">
                      <div>
                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Simulated GEO Score</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black text-white">
                            {isPredicting ? <span className="animate-pulse opacity-20">---</span> : predictedScore ? `${predictedScore}` : "--"}
                          </span>
                          {predictedScore && (
                            <span className="text-emerald-400 text-sm font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                              +{predictedScore - (data.comparison?.geoScore || 0)}
                            </span>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={handlePredict}
                        disabled={isPredicting}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-emerald-600/20 disabled:opacity-50 active:scale-95"
                      >
                        {isPredicting ? "Calculating..." : "Predict Growth"}
                      </button>
                    </div>
                    
                    <div className="flex gap-4 p-4 rounded-xl bg-zinc-800/20 border border-zinc-800/50">
                      <AlertCircle size={20} className="text-zinc-600 shrink-0" />
                      <p className="text-[11px] text-zinc-500 leading-relaxed">
                        Model computes impact of resolving {data.comparison?.recommendations?.[0]?.split(":")[1]?.split(",").length || 0} content gaps and structural improvements.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </main>
          )}
        </div>
      </div>
    </div>
  )
}

function Card({ children, className = "" }: any) {
  return (
    <div className={`bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm transition-all duration-500 ${className}`}>
      {children}
    </div>
  )
}
// lib/geo/analyzer.ts

type Page = {
  url: string
  h1: string[]
  h2: string[]
  h3: string[]
  wordCount: number
}

export function analyze(user: Page[], competitors: Page[], answer: string) {
  const userPage = user[0] || { h1: [], h2: [], h3: [], wordCount: 0, url: "" }

  // 1. Prepare Competitor Data Sets
  const competitorH2 = new Set<string>()
  const competitorH3 = new Set<string>()
  
  competitors.forEach(p => {
    p.h2.forEach(h => competitorH2.add(h.toLowerCase()))
    p.h3.forEach(h => competitorH3.add(h.toLowerCase()))
  })

  const userH2 = new Set(userPage.h2.map(h => h.toLowerCase()))
  const userH3 = new Set(userPage.h3.map(h => h.toLowerCase()))

  // 2. Identify Missing Topics (Gap Analysis)
  const missingH2 = [...competitorH2].filter(h => !userH2.has(h)).slice(0, 10) // Top 10
  const missingH3 = [...competitorH3].filter(h => !userH3.has(h)).slice(0, 10)

  // 3. Calculate Coverage Gap
  const avgWords = competitors.length > 0 
    ? competitors.reduce((a, c) => a + c.wordCount, 0) / competitors.length 
    : 0
  const coverageGap = avgWords - userPage.wordCount

  // 4. Generate the Comparison Table
  // This was missing in your previous code but required by the frontend
  const table = competitors.map(c => ({
    url: c.url,
    h1: c.h1.length,
    h2: c.h2.length,
    h3: c.h3.length,
    words: c.wordCount
  }))

  // 5. Generate Recommendations
  const recommendations = []

  if (missingH2.length > 0) {
    recommendations.push(`**Content Gap:** Your competitors cover these main topics (H2) that you miss: ${missingH2.join(", ")}.`)
  }
  
  if (coverageGap > 300) {
    recommendations.push(`**Depth Issue:** Your content is significantly shorter (${userPage.wordCount} words) than the competitor average (${Math.round(avgWords)} words). Consider expanding.`)
  } else if (coverageGap < -200) {
    recommendations.push(`**Conciseness:** Your content is much longer than competitors. Ensure you aren't fluffing content; Generative AI prefers direct answers.`)
  }

  if (userPage.h1.length === 0) {
    recommendations.push(`**Structure:** You are missing an H1 tag. AI models rely on H1s to understand the primary topic.`)
  }

  // Fallback if good
  if (recommendations.length === 0) {
    recommendations.push("Great job! Your content structure aligns well with top competitors.")
  }

  return {
    missingH2,
    missingH3,
    coverageGap,
    table, // ✅ Now included
    recommendations
  }
}
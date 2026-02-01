type Page = {
  url: string
  h1: string[]
  h2: string[]
  h3: string[]
  wordCount: number
}

export function analyze(user: Page[], competitors: Page[], answer: string) {
  if (!user.length) return {}

  const u = user[0]

  /* ========================
     COMPETITOR BASELINES
  ======================== */
  const avgWords =
    competitors.reduce((a, c) => a + c.wordCount, 0) /
    (competitors.length || 1)

  const competitorH2 = new Set(
    competitors.flatMap((c) => c.h2.map((h) => h.toLowerCase()))
  )

  const competitorH3 = new Set(
    competitors.flatMap((c) => c.h3.map((h) => h.toLowerCase()))
  )

  const yourH2 = new Set(u.h2.map((h) => h.toLowerCase()))
  const yourH3 = new Set(u.h3.map((h) => h.toLowerCase()))

  /* ========================
     COVERAGE SCORE (40)
  ======================== */
  const matchedH2 = [...competitorH2].filter((h) => yourH2.has(h)).length
  const coverageRatio =
    competitorH2.size === 0 ? 1 : matchedH2 / competitorH2.size

  const coverageScore = coverageRatio * 40

  /* ========================
     DEPTH SCORE (20)
  ======================== */
  const ratio = u.wordCount / (avgWords || 1)

  let depthScore = 0

  if (ratio > 0.9 && ratio < 1.3) depthScore = 20
  else if (ratio > 0.7 && ratio < 1.5) depthScore = 14
  else depthScore = 8

  /* ========================
     STRUCTURE SCORE (15)
  ======================== */
  const structureScore =
    Math.min(u.h2.length / 10, 1) * 10 +
    Math.min(u.h3.length / 15, 1) * 5

  /* ========================
     READABILITY SCORE (15)
  ======================== */
  const wordsPerHeading =
    u.wordCount / (u.h2.length + u.h3.length + 1)

  let readabilityScore = 0

  if (wordsPerHeading < 150) readabilityScore = 15
  else if (wordsPerHeading < 250) readabilityScore = 10
  else readabilityScore = 5

  /* ========================
     GAP PENALTY (10)
  ======================== */
  const missingH2 = [...competitorH2].filter((h) => !yourH2.has(h))
  const gapPenalty = Math.max(10 - missingH2.length * 2, 0)

  /* ========================
     FINAL GEO SCORE
  ======================== */
  const geoScore = Math.round(
    coverageScore +
      depthScore +
      structureScore +
      readabilityScore +
      gapPenalty
  )

  /* ========================
     RECOMMENDATIONS
  ======================== */
  const recommendations: string[] = []

  if (missingH2.length)
    recommendations.push(
      `Add missing sections: ${missingH2.slice(0, 5).join(", ")}`
    )

  if (ratio < 0.8)
    recommendations.push("Increase content depth (add more detailed sections)")

  if (ratio > 1.6)
    recommendations.push("Content too long → remove fluff for AI clarity")

  if (wordsPerHeading > 250)
    recommendations.push("Break large paragraphs into more headings")

  if (!u.h3.length)
    recommendations.push("Add H3 sub-sections for better structure")

  return {
    geoScore,
    missingH2,
    recommendations,
  }
}

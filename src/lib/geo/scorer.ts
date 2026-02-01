export function calculateGeoScore(user: any, competitors: any[]) {
  if (!user || competitors.length === 0) return 0

  const avgWords =
    competitors.reduce((a, c) => a + c.wordCount, 0) / competitors.length

  const wordScore = Math.min(40, (user.wordCount / avgWords) * 40)
  const headingScore = Math.min(30, (user.h2.length / 20) * 30)
  const depthScore = Math.min(30, (user.h3.length / 30) * 30)

  return Math.round(wordScore + headingScore + depthScore)
}

export function scorePage(p: any) {
  let score = 0

  score += p.h2.length * 2
  score += p.h3.length
  score += Math.min(p.wordCount / 300, 10)

  return Math.round(score)
}

export function comparePages(pages: any[]) {
  if (!pages.length) return []

  const base = pages[0] // your URL (first one)

  return pages.map((p) => ({
    url: p.url,
    h1: p.h1.length,
    h2: p.h2.length,
    h3: p.h3.length,
    words: p.wordCount,

    // 🔥 comparison vs your page
    h2Diff: p.h2.length - base.h2.length,
    wordsDiff: p.wordCount - base.wordCount,
  }))
}

import * as cheerio from "cheerio"

export async function scrapeUrls(urls: string[] = []) {
  // 🛡️ Safety check — prevents "not iterable" crash
  if (!Array.isArray(urls)) {
    console.warn("scrapeUrls received non-array:", urls)
    return []
  }

  const results: any[] = []

  for (const url of urls) {
    try {
      if (!url) continue

      const res = await fetch(url)

      // 🛡️ skip bad responses
      if (!res.ok) {
        console.warn("Failed to fetch:", url)
        continue
      }

      const html = await res.text()

      const $ = cheerio.load(html)

      const h1 = $("h1").map((_, el) => $(el).text().trim()).get()
      const h2 = $("h2").map((_, el) => $(el).text().trim()).get()
      const h3 = $("h3").map((_, el) => $(el).text().trim()).get()

      const text = $("body").text()
      const wordCount = text.split(/\s+/).filter(Boolean).length

      results.push({
        url,
        h1,
        h2,
        h3,
        wordCount,
      })
    } catch (err) {
      // 🛡️ never crash whole API because 1 site failed
      console.error("Scrape failed:", url, err)
    }
  }

  return results
}

import * as cheerio from "cheerio"

export interface PageStructure {
  url: string
  h1: string[]
  h2: string[]
  h3: string[]
  wordCount: number
}

export async function scrapeUrls(urls: string[]): Promise<PageStructure[]> {
  const results: PageStructure[] = []

  for (const url of urls) {
    try {
      console.log("Scraping:", url)

      const html = await fetch(url).then((r) => r.text())
      const $ = cheerio.load(html)

      // ===== Extract headings =====
      const h1 = $("h1")
        .map((_, el) => $(el).text().trim())
        .get()

      const h2 = $("h2")
        .map((_, el) => $(el).text().trim())
        .get()

      const h3 = $("h3")
        .map((_, el) => $(el).text().trim())
        .get()

      // ===== Word count =====
      const bodyText = $("body").text().replace(/\s+/g, " ")
      const wordCount = bodyText.split(" ").length

      results.push({
        url,
        h1,
        h2,
        h3,
        wordCount,
      })
    } catch (err) {
      console.error("Failed scraping:", url)

      results.push({
        url,
        h1: [],
        h2: [],
        h3: [],
        wordCount: 0,
      })
    }
  }

  return results
}

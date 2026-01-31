import { NextResponse } from "next/server"
import { scrapeUrls } from "@/lib/geo/scraper"
import { analyze } from "@/lib/geo/analyzer"
import { generateAnswer } from "@/lib/geo/gemini"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // ✅ safe defaults
    const urls: string[] = Array.isArray(body.urls) ? body.urls : []
    const competitors: string[] = Array.isArray(body.competitors)
      ? body.competitors
      : []
    const query: string = body.query || ""

    // ✅ validation
    if (urls.length === 0) {
      return NextResponse.json(
        { error: "At least one main URL is required" },
        { status: 400 }
      )
    }

    // 🚀 scrape in parallel (FASTER)
    const [userStructure, competitorStructures] = await Promise.all([
      scrapeUrls(urls),
      scrapeUrls(competitors),
    ])

    // ✅ AI optional
    let answer = ""
    if (query) {
      answer = await generateAnswer(query)
    }

    // ✅ comparison logic
    const comparison = analyze(userStructure, competitorStructures, answer)

    return NextResponse.json({
      success: true,
      answer,
      userStructure,
      competitorStructures,
      comparison,
    })
  } catch (error) {
    console.error("Analyze API failed:", error)

    return NextResponse.json(
      { error: "Analyze failed. Check server logs." },
      { status: 500 }
    )
  }
}

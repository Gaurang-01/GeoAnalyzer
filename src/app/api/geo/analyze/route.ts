import { NextResponse } from "next/server"
import { scrapeUrls } from "@/lib/geo/scraper"
import { analyze } from "@/lib/geo/analyzer"
import { generateAnswer } from "@/lib/geo/gemini"

export async function POST(req: Request) {
  const { urls, query } = await req.json()

  const structure = await scrapeUrls(urls)
  const recommendations = analyze(structure)
  const answer = await generateAnswer(query)

  return NextResponse.json({
    answer,
    structure,
    recommendations,
  })
}

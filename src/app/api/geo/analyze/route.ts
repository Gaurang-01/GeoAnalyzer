import { NextResponse } from "next/server"
import { scrapeUrls } from "@/lib/geo/scraper"
import { analyze } from "@/lib/geo/analyzer"



export async function POST(req: Request) {
  const { urls } = await req.json()

  const structure = await scrapeUrls(urls)
  console.log(structure)


  return NextResponse.json({
    structure,
    answer: "AI coming soon",
    const recommendations = analyze(structure)
  })
}

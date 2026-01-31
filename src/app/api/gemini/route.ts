import { NextResponse } from "next/server"
import { geminiModel } from "@/lib/gemini"

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    const result = await geminiModel.generateContent(prompt)
    const response = result.response.text()

    return NextResponse.json({ response })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Gemini request failed" },
      { status: 500 }
    )
  }
}

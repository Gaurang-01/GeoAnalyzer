import { NextResponse } from "next/server"
import { generateAnswer } from "@/lib/geo/ai"

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ reply: "Ask me something 🙂" })
    }

    const reply = await generateAnswer(
      `You are a GEO (Generative Engine Optimization) assistant. Help users optimize content.\n\nUser: ${message}`
    )

    return NextResponse.json({ reply })
  } catch (err) {
    console.error(err)
    return NextResponse.json({
      reply: "AI failed. Try again."
    })
  }
}

import { NextResponse } from "next/server";
import { rewriteContent } from "@/lib/geo/rewrite";

export async function POST(req: Request) {
  try {
    const { content, query, recommendations } = await req.json();
    const refinedText = await rewriteContent(content, query, recommendations);
    return NextResponse.json({ refinedText });
  } catch (error) {
    return NextResponse.json({ error: "AI Refinement Failed" }, { status: 500 });
  }
}
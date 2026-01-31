export async function generateAnswer(query: string) {
  try {
    if (!query) return ""

    const key = process.env.OPENAI_API_KEY
    console.log("KEY EXISTS:", !!key)

    if (!key) return "AI key missing"

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an SEO assistant. Provide a short direct answer.",
          },
          {
            role: "user",
            content: query,
          },
        ],
        temperature: 0.3,
      }),
    })

    const data = await res.json()

    console.log("OPENAI RAW:", data)

    return data.choices?.[0]?.message?.content || "No answer generated"
  } catch (err) {
    console.error("OPENAI FAILED:", err)
    return "AI generation failed"
  }
}

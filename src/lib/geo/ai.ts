export async function generateAnswer(query: string) {
  const key = process.env.GROQ_API_KEY

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "Give short SEO optimized answer" },
        { role: "user", content: query },
      ],
    }),
  })

  const data = await res.json()
  return data.choices?.[0]?.message?.content || ""
}

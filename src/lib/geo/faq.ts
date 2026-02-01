import { generateAnswer } from "./ai"

export async function generateFAQ(headings: string[]) {
  const prompt = `
Create 5 short FAQ questions with answers from these topics:

${headings.join(", ")}

Format:
Q:
A:
`

  return generateAnswer(prompt)
}

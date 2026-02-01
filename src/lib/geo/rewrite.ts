import { generateAnswer } from "./ai";

export async function rewriteContent(text: string, query: string, recommendations: string[]) {
  const prompt = `
    REWRITE TASK: Generative Engine Optimization (GEO)
    TARGET QUERY: "${query}"
    ROADMAP: ${recommendations.join(" | ")}

    ORIGINAL CONTENT: "${text}"

    INSTRUCTIONS:
    1. Answer the query directly in the first sentence.
    2. Inject missing entities from the roadmap naturally.
    3. Remove fluff; ensure high information density.
    4. Use bolding for key terms.
  `;
  return generateAnswer(prompt);
}
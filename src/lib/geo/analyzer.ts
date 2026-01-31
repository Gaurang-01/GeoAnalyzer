import { PageStructure } from "./scraper"

export function analyze(structure: PageStructure[]) {
  const recommendations: string[] = []

  for (const page of structure) {
    if (page.h2.length < 3) {
      recommendations.push(`Add more H2 sections for ${page.url}`)
    }

    if (page.wordCount < 800) {
      recommendations.push(`Increase content depth for ${page.url}`)
    }

    if (page.h3.length === 0) {
      recommendations.push(`Add H3 sub-sections for better hierarchy`)
    }
  }

  return recommendations
}

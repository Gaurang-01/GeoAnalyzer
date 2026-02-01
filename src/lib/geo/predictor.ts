export function predictRanking(currentScore: number, recommendations: string[]) {
  const ENTITY_WEIGHT = 7.5; 
  const STRUCTURAL_WEIGHT = 5.0;

  const hasGaps = recommendations.some(r => r.toLowerCase().includes("gap") || r.toLowerCase().includes("missing"));
  const hasStructure = recommendations.some(r => r.toLowerCase().includes("h2") || r.toLowerCase().includes("fluff"));

  let potentialBoost = 0;
  if (hasGaps) potentialBoost += ENTITY_WEIGHT;
  if (hasStructure) potentialBoost += STRUCTURAL_WEIGHT;

  // Diminishing returns: harder to improve an already high score
  const multiplier = 1 - (currentScore / 100);
  const finalScore = currentScore + (potentialBoost * multiplier);

  return Math.min(98, Math.round(finalScore));
}
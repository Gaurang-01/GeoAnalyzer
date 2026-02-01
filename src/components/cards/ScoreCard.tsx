export default function ScoreCard({ score }: { score: number }) {
  return (
    <div className="bg-black text-white p-6 rounded-xl text-center">
      <h2 className="text-lg mb-2">GEO Score</h2>
      <div className="text-5xl font-bold">{score}/100</div>
    </div>
  )
}

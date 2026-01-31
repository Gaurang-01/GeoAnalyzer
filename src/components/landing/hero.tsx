import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-background to-muted/20">
      
      <h1 className="text-4xl md:text-6xl font-bold max-w-4xl leading-tight">
        Make Your Content
        <span className="text-primary"> Visible to AI Answers</span>
      </h1>

      <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
        Analyze how generative engines interpret your website. 
        Discover missing topics, structural gaps, and get actionable 
        recommendations to rank inside AI-generated answers.
      </p>

      <div className="mt-8 flex gap-4">
        <Button size="lg" asChild>
          <Link href="/dashboard">
            Start Analysis
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>

        <Button variant="outline" size="lg" asChild>
          <Link href="#features">How it works</Link>
        </Button>
      </div>

      {/* simple trust metrics */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-muted-foreground">
        <div>⚡ AI Answer Analysis</div>
        <div>📊 Structural Insights</div>
        <div>🧠 Competitor Comparison</div>
        <div>✅ Actionable Fixes</div>
      </div>

    </section>
  )
}

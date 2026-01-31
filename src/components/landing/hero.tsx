"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[150px] rounded-full opacity-50" />
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center space-y-10">
          
          {/* New Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary animate-in fade-in slide-in-from-top-4">
            <Sparkles className="h-3 w-3" />
            <span>Introducing AI Answer Insights</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
              Make Your Content <br />
              <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                Visible to AI Answers
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
              Analyze how generative engines interpret your website. Discover missing topics, structural gaps, and get actionable recommendations.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
            <Button asChild size="lg" className="h-12 px-8 text-base gap-2 shadow-xl shadow-primary/10">
              <Link href="/login">
                Start Analysis <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base backdrop-blur-sm border-border/40" asChild>
              <Link href="#faq">How it works</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
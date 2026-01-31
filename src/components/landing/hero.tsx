"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, BarChart3, MessageSquare, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          
          {/* Main Heading */}
          <div className="space-y-4 max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
              Make Your Content Visible to <br className="hidden md:block" /> AI Answers
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Analyze how generative engines interpret your website. Discover missing topics, 
              structural gaps, and get actionable recommendations to rank inside AI-generated answers.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Button asChild size="lg" className="h-12 px-8 text-base gap-2">
              <Link href="/login">
                Start Analysis <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base" asChild>
              <Link href="#faq">How it works</Link>
            </Button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
              <Zap className="h-4 w-4 text-orange-500" />
              AI Answer Analysis
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
              <BarChart3 className="h-4 w-4 text-blue-500" />
              Structural Insights
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
              <MessageSquare className="h-4 w-4 text-pink-500" />
              Competitor Comparison
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              Actionable Fixes
            </div>
          </div>
        </div>
      </div>

      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
      </div>
    </section>
  )
}
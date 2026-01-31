"use client"

import { 
  GripVertical, 
  ArrowLeftRight, 
  FileQuestion, 
  PenTool, 
  LineChart 
} from "lucide-react"

const features = [
  { 
    icon: GripVertical, 
    title: "Structured Analysis", 
    desc: "Unlock competitive environment for business by deep-diving into content architecture." 
  },
  { 
    icon: ArrowLeftRight, 
    title: "Competitor Comparison", 
    desc: "Creates a new standard for AI readable content by analyzing side-by-side with market leaders." 
  },
  { 
    icon: FileQuestion, 
    title: "Auto FAQ Generator", 
    desc: "Provides a fair chance for new and small websites to rank in AI-generated answers." 
  },
  { 
    icon: PenTool, 
    title: "Rewrite Assistant", 
    desc: "Improvises trust and accuracy in AI generated answers with real-time content recommendations." 
  },
  { 
    icon: LineChart, 
    title: "Probability Predictor", 
    desc: "Analyze before and after probability of AI usage using our proprietary GEO score and graph." 
  },
]

export function Features() {
  return (
    <section className="py-24 relative bg-background overflow-hidden">
      <div className="container relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Optimize for the Future of Search
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our toolkit helps you understand and improve how AI engines prioritize your website content.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group relative p-8 rounded-2xl border border-border/40 bg-card/30 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-primary/5"
            >
              <div className="mb-6 inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full -z-10" />
    </section>
  )
}
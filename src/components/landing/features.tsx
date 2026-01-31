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
    title: "Structured Analysis",
    desc: "Deep dive into your data with automated structuring.",
    // 1. Check if this filename is EXACTLY correct in your /public folder.
    // 2. Note: I wrapped the path in encodeURIComponent-style safety or just use clean names.
    bgImage: "/sa.jpeg", 
    icon: GripVertical,
  },
  {
    title: "Competitor Comparison",
    desc: "See how you stack up against the market leaders.",
    // Matching "cc - Copy.jpeg" from your screenshot
    bgImage: "/cc - Copy.jpeg",
    icon: ArrowLeftRight,
  },
  {
    title: "Auto FAQ Generator",
    desc: "Instant answers for your customers, powered by AI.",
    // Matching "Auto FAQ Generator - Copy.jpeg"
    bgImage: "/Auto FAQ Generator - Copy.jpeg",
    icon: FileQuestion,
  },
  {
    title: "Rewrite Assistant",
    desc: "Polish your content with AI-driven suggestions.",
    bgImage: "/Rewrite Assistant.jpeg",
    icon: PenTool,
  },
  {
    title: "Probability Predictor",
    desc: "Forecast outcomes using advanced statistical models.",
    bgImage: "/Probability Predictor.jpeg",
    icon: LineChart,
  },
];

export function Features() {
  return (
    <section className="relative py-24 overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to analyze, compare, and generate content with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group relative h-[350px] rounded-2xl border border-border/40 overflow-hidden transition-all duration-500 hover:border-primary/50 shadow-lg"
            >
              {/* Background Image with Overlay */}
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  // Added a darker gradient to ensure text readability regardless of the image
                  backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.2)), url('${f.bgImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              {/* Content Overlay */}
              <div className="relative z-10 h-full p-8 flex flex-col justify-end text-white">
                <div className="mb-4 inline-flex w-fit p-3 rounded-xl bg-white/10 backdrop-blur-md text-white group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-white/80 leading-relaxed text-sm">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
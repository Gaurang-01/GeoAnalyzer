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
    bgImage: "/sa.jpeg", 
    icon: GripVertical,
  },
  {
    title: "Competitor Comparison",
    desc: "See how you stack up against the market leaders.",
    bgImage: "/cc - Copy.jpeg",
    icon: ArrowLeftRight,
  },
  {
    title: "Auto FAQ Generator",
    desc: "Instant answers for your customers, powered by AI.",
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
    /* Key Change: Updated bg-background to bg-transparent and added z-10.
       This ensures the grid from GridBackground is visible behind this section.
    */
    <section className="relative py-24 overflow-hidden bg-transparent z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Powerful Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Everything you need to analyze, compare, and generate content with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group relative h-[350px] rounded-2xl border border-border/40 overflow-hidden transition-all duration-500 hover:border-primary/50 shadow-2xl"
            >
              {/* Background Image with Overlay 
                  The gradient now uses semi-transparency to let some background light through.
              */}
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8) 10%, rgba(0,0,0,0.3) 50%, transparent), url('${f.bgImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              {/* Content Overlay 
                  Added backdrop-blur to the container to enhance the "Glassmorphism" effect.
              */}
              <div className="relative z-10 h-full p-8 flex flex-col justify-end text-white backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all duration-500">
                <div className="mb-4 inline-flex w-fit p-3 rounded-xl bg-white/10 backdrop-blur-md text-white group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 border border-white/10">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2 tracking-tight">{f.title}</h3>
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
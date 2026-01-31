"use client"

import { Zap, Shield, Rocket, Users, BarChart, CreditCard } from "lucide-react"

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Experience blazing fast load times and smooth interactions." },
  { icon: Shield, title: "Secure by Default", desc: "Enterprise-grade security with row-level encryption." },
  { icon: Rocket, title: "Deploy in Minutes", desc: "Go from idea to production in minutes with zero config." },
  { icon: Users, title: "Team Collaboration", desc: "Built-in tools for your team to collaborate and iterate faster." },
  { icon: BarChart, title: "Analytics & Insights", desc: "Track user behavior and monitor performance in real-time." },
  { icon: CreditCard, title: "Payment Ready", desc: "Integrated payment processing with Stripe and Razorpay." },
]

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Everything you need to launch</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A complete toolkit with authentication, payments, and AI insights to build your product.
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
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
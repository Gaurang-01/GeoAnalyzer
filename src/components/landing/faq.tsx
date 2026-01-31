"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, HelpCircle } from "lucide-react"

export function FAQ() {
  return (
    /* Key Changes: 
      1. Changed bg-[#050505] to bg-transparent
      2. Added relative z-10 to ensure it sits above the grid but allows the glow to pass
    */
    <section id="faq" className="relative bg-transparent text-white px-6 py-24 lg:py-40 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Side: Sticky Header */}
        <div className="lg:sticky lg:top-24 h-fit flex flex-col items-start lg:max-w-[40%] gap-6">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
            <HelpCircle size={16} className="text-white" />
            <span>Got Questions?</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          
          <p className="text-lg text-gray-400 leading-relaxed text-balance">
            Can&apos;t find the answer you&apos;re looking for? Reach out to our friendly support team. We&apos;re here to help you succeed!
          </p>

          <div className="pt-4">
            <Button 
              asChild 
              size="lg"
              className="group bg-white text-black hover:bg-gray-200 rounded-full px-8 py-7 text-lg font-bold transition-all duration-300"
            >
              <Link href="/contact-support" className="flex items-center gap-2">
                Contact Support
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="flex-1">
          <Accordion type="single" collapsible className="w-full space-y-2">
            <AccordionItem value="item-1" className="border-b border-white/10 group px-2 hover:bg-white/[0.02] transition-colors">
              <AccordionTrigger className="text-left text-xl font-medium py-7 hover:no-underline">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  What is Generative Engine Optimization (GEO)?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-gray-400 pb-8 pl-0 lg:pl-2">
                GEO is the process of optimizing your website content so that AI-driven search engines like ChatGPT, Perplexity, and Google Gemini can easily find, understand, and cite your site as a primary source.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b border-white/10 group px-2 hover:bg-white/[0.02] transition-colors">
              <AccordionTrigger className="text-left text-xl font-medium py-7 hover:no-underline">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  How does the GEO Score work?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-gray-400 pb-8 pl-0 lg:pl-2">
                Our algorithm analyzes your content structure, keyword density for LLMs, and technical metadata to provide a probability score, predicting how likely an AI is to use your content in its answers.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b border-white/10 group px-2 hover:bg-white/[0.02] transition-colors">
              <AccordionTrigger className="text-left text-xl font-medium py-7 hover:no-underline">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  Can Geo Analyzer help small websites?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-gray-400 pb-8 pl-0 lg:pl-2">
                Yes! Our mission is to provide a fair chance for small and new websites to compete with industry giants by focusing on content structure and AI-readability rather than just domain authority.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

      </div>
    </section>
  )
}
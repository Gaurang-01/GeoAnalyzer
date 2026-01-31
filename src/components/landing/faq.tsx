import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, HelpCircle } from "lucide-react"

export function FAQ() {
  return (
    <section id="faq" className="bg-[#050505] text-white px-6 py-24 lg:py-40 overflow-hidden">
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

        {/* Right Side: Accordion Placeholder */}
        <div className="flex-1">
          <Accordion type="single" collapsible className="w-full space-y-2">
            {/* You can manually add items here or map through a new data source */}
            <AccordionItem value="item-1" className="border-b border-white/10 group px-2 hover:bg-white/[0.02]">
              <AccordionTrigger className="text-left text-xl font-medium py-7 hover:no-underline">
                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  Insert your custom question here?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-lg text-gray-400 pb-8 pl-0 lg:pl-2">
                Your custom answer goes here.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

      </div>
    </section>
  )
}
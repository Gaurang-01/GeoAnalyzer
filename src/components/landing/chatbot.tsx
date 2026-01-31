"use client"

import { useState } from "react"
import { MessageCircle, X, Send, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-4">
      {/* Chat Window */}
      {isOpen && (
        <Card className="w-[350px] sm:w-[400px] h-[500px] flex flex-col border-border/40 bg-background/95 backdrop-blur-md shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="border-b border-border/40 flex flex-row items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-sm font-bold">Geo Assistant</CardTitle>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Always Online</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Sample Messages */}
            <div className="bg-accent/50 p-3 rounded-2xl rounded-tl-none text-xs max-w-[80%] border border-border/40">
              Hello! I am the Geo Analyzer assistant. How can I help you optimize your content for AI today?
            </div>
          </CardContent>

          <CardFooter className="p-4 border-t border-border/40">
            <div className="flex w-full items-center gap-2">
              <Input 
                placeholder="Ask about GEO scores..." 
                className="bg-background/50 border-border/40 text-xs h-9" 
              />
              <Button size="icon" className="h-9 w-9 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}

      {/* Floating Circle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className={`h-14 w-14 rounded-full shadow-xl transition-all duration-300 hover:scale-110 ${
          isOpen ? "rotate-90 bg-muted text-foreground hover:bg-muted" : "bg-primary shadow-primary/20"
        }`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  )
}
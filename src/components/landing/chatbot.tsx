"use client"

import { useState } from "react"
import { MessageCircle, X, Send, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type Msg = {
  role: "user" | "bot"
  text: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hello! I'm your GEO Assistant. Ask me about improving rankings, scores or SEO."
    }
  ])

  // 🔥 SEND MESSAGE
  const sendMessage = async () => {
    if (!input.trim()) return

    const userMsg: Msg = { role: "user", text: input }

    setMessages(prev => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/geo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      })

      const data = await res.json()

      const botMsg: Msg = {
        role: "bot",
        text: data.reply || "No response"
      }

      setMessages(prev => [...prev, botMsg])
    } catch {
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Server error 😅" }
      ])
    }

    setLoading(false)
  }

  // enter key support
  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage()
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-4">

      {isOpen && (
        <Card className="w-[360px] sm:w-[420px] h-[500px] flex flex-col shadow-2xl">

          {/* HEADER */}
          <CardHeader className="flex flex-row justify-between items-center">
            <div className="flex gap-2 items-center">
              <Bot className="w-5 h-5 text-primary" />
              <CardTitle className="text-sm">Geo Assistant</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          {/* MESSAGES */}
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">

            {messages.map((m, i) => (
              <div
                key={i}
                  className={`p-3 rounded-xl max-w-[80%] text-sm ${
                  m.role === "user"
                  ? "ml-auto bg-primary text-white"
                  : "bg-muted text-black dark:text-white"
                  }`}
              >
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="text-muted-foreground text-xs">
                typing...
              </div>
            )}
          </CardContent>

          {/* INPUT */}
          <CardFooter>
            <div className="flex gap-2 w-full">
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about GEO score..."
              />

              <Button onClick={sendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      )}

      {/* FLOAT BUTTON */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className="h-14 w-14 rounded-full"
      >
        {isOpen ? <X /> : <MessageCircle />}
      </Button>
    </div>
  )
}

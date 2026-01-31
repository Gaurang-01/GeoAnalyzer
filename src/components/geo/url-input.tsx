"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function UrlInput({ onSubmit }: any) {
  const [urls, setUrls] = useState("")
  const [question, setQuestion] = useState("")

  return (
    <div className="flex gap-4 flex-col md:flex-row">

      <Input
        placeholder="Enter URLs (comma separated)"
        value={urls}
        onChange={(e) => setUrls(e.target.value)}
      />

      <Input
        placeholder="Ask AI (e.g. What is GEO?)"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <Button
        onClick={() =>
          onSubmit({
            urls: urls.split(","),
            query: question,
          })
        }
      >
        Analyze
      </Button>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"

export function GridBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      setOpacity(1) // Only show spotlight once mouse moves
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-[#050505] overflow-hidden pointer-events-none">
      {/* 1. THE BRIGHT NEUTRAL GRID 
          Uses white at approx 13% opacity (#ffffff22) for high contrast on black.
      */}
      <div 
        className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:45px_45px]" 
        style={{
          // Linear mask ensures the grid remains visible as you scroll down.
          maskImage: "linear-gradient(to bottom, white 0%, white 95%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, white 0%, white 95%, transparent 100%)"
        }}
      />
      
      {/* 2. THE GREYISH INTERACTIVE SPOTLIGHT 
          Replaced blue with rgba(255, 255, 255, 0.08) for a clean, greyish brightness.
      */}
      <div 
        className="absolute inset-0 transition-opacity duration-500 ease-out"
        style={{
          opacity: opacity,
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.08), transparent 80%)`,
        }}
      />

      {/* 3. STATIC AMBIENT GLOW
          Uses a very subtle white tint to keep the Hero section illuminated.
      */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_1200px_at_50%_-300px,rgba(255,255,255,0.06),transparent)]" />
      
      {/* 4. SECONDARY DEPTH LAYER
          Adds a faint greyish depth to the lower sections of the page.
      */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_80%_800px,rgba(255,255,255,0.03),transparent)]" />
    </div>
  )
}
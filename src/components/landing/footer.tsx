"use client"

import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 bg-background py-12 md:py-16">
      <div className="container flex flex-col gap-10 md:flex-row md:justify-between">
        
        {/* Branding Section */}
        <div className="flex flex-col gap-4 max-w-sm">
          <Link href="/" className="text-xl font-bold tracking-tighter">
            Geo Analyzer
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Analyze, optimize, and improve your visibility in AI-generated search results.
          </p>
        </div>

        {/* Simplified Navigation */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Company
            </h4>
            <nav className="flex flex-col gap-2">
              <Link 
                href="/about" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="container mt-12 pt-8 border-t border-border/40">
        <p className="text-center text-xs text-muted-foreground">
          © {currentYear} Geo Analyzer. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
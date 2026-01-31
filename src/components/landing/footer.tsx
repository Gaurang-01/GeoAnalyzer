"use client"

import Link from "next/link"

export function Footer() {
  return (
    /* Key Updates:
       - bg-transparent allows the GridBackground and mouse glow to shine through.
       - border-white/10 keeps the border subtle against the pitch black background.
       - relative z-10 ensures it stays above the grid layer.
    */
    <footer className="relative bg-transparent border-t border-white/10 py-12 z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Geo Analyzer
            </h2>
            <p className="text-neutral-400 max-w-xs leading-relaxed">
              Analyze, optimize, and improve your visibility in AI-generated search results. 
              Stay ahead in the era of generative engines.
            </p>
          </div>

          {/* Company Column */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-neutral-400 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#features" className="text-neutral-400 hover:text-white transition-colors">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column (Optional Placeholder) */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                  LinkedIn
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} Geo Analyzer. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-neutral-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
import type React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import { Chatbot } from "@/components/landing/chatbot"; //
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Updated from "SaaS MVP" to "Geo Analyzer"
  title: "Geo Analyzer - Make Your Content Visible to AI Answers", 
  description:
    "Analyze and optimize your website content for generative engines like ChatGPT and Perplexity.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-background">
        <Suspense fallback={<div>Loading...</div>}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* The main wrapper for your pages */}
            <main className="relative flex min-h-screen flex-col">
              {children}
            </main>

            {/* The Floating Chatbot Component */}
            <Chatbot /> 
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
import type React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import { Chatbot } from "@/components/landing/chatbot";
import { GridBackground } from "@/components/landing/grid-background"; // Import here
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
  title: "Geo Analyzer - Make Your Content Visible to AI Answers", 
  description:
    "Analyze and optimize your website content for generative engines like ChatGPT and Perplexity.",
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
      <body className="font-sans antialiased bg-black"> {/* Added bg-black here */}
        <Suspense fallback={<div>Loading...</div>}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* 1. The Background Layer (Fixed & Underneath) */}
            <GridBackground /> 

            {/* 2. The Content Layer (Scrollable & Above) */}
            <main className="relative z-10 flex min-h-screen flex-col">
              {children}
            </main>

            {/* 3. The Interactive Layer (Floating) */}
            <Chatbot /> 
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
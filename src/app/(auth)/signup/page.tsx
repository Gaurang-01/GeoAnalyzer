"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Chrome, Github } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="container relative flex min-h-screen flex-col items-center justify-center py-12">
      {/* Back Button */}
      <Link
        href="/"
        className="absolute left-4 top-4 md:left-8 md:top-8 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <Card className="w-full max-w-[450px] border-border/40 bg-background/95 backdrop-blur-sm shadow-2xl">
        <CardHeader className="space-y-2 text-center pt-8">
          <div className="flex justify-center mb-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
              Geo Analyzer
            </Link>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Create an account</CardTitle>
          <CardDescription>
            Enter your information below to get started with your analysis
          </CardDescription>
        </CardHeader>
        
        <CardContent className="grid gap-6">
          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="gap-2 border-border/40 hover:bg-accent">
              <Github className="h-4 w-4" />
              Github
            </Button>
            <Button variant="outline" className="gap-2 border-border/40 hover:bg-accent">
              <Chrome className="h-4 w-4" />
              Google
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/40" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with email</span>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input 
                id="full-name" 
                placeholder="John Doe" 
                className="bg-background/50 border-border/40 focus-visible:ring-primary" 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@example.com" 
                className="bg-background/50 border-border/40 focus-visible:ring-primary" 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                className="bg-background/50 border-border/40 focus-visible:ring-primary" 
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 pb-8">
          <Button className="w-full font-semibold" size="lg">
            Create account
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-foreground hover:text-primary transition-colors">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>

      {/* Decorative Background Glow */}
      <div className="absolute -z-10 h-full w-full overflow-hidden pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-primary/5 blur-[140px] rounded-full" />
      </div>
    </div>
  )
}
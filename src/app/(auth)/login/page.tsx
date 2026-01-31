import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; redirect?: string }>
}) {
  const { error } = await searchParams;

  return (
    <div className="container relative flex min-h-screen flex-col items-center justify-center py-12">
      {/* 1. Back Button - Improved Navigation */}
      <Link
        href="/"
        className="absolute left-4 top-4 md:left-8 md:top-8 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      {/* 2. Glassmorphism Card */}
      <Card className="w-full max-w-[420px] border-border/40 bg-background/95 backdrop-blur-sm shadow-2xl">
        <CardHeader className="space-y-2 text-center pt-8">
          <div className="flex justify-center mb-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
              Geo Analyzer
            </Link>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Welcome back</CardTitle>
          <CardDescription className="text-balance">
            Enter your credentials to access your AI analysis dashboard
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pb-8">
          {/* 3. Enhanced Error Handling Style */}
          {error === "connection_failed" && (
            <Alert variant="destructive" className="mb-6 border-destructive/50 bg-destructive/10 text-destructive animate-in fade-in slide-in-from-top-1">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-xs font-medium">
                Authentication service unavailable. Check your connection.
              </AlertDescription>
            </Alert>
          )}

          {/* 4. Your Functional Logic Component */}
          <div className="grid gap-6">
             <LoginForm />
          </div>
        </CardContent>
      </Card>

      {/* 5. Background Decorative Glow (Consistent with Hero.tsx) */}
      <div className="absolute -z-10 h-full w-full overflow-hidden pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-primary/5 blur-[140px] rounded-full" />
      </div>
    </div>
  )
}
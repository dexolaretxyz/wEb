"use client"

import * as React from "react"
import { Lock, ArrowRight } from "lucide-react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GlowCard } from "@/components/shared/GlowCard"

export default function ComingSoon() {
  const [email, setEmail] = React.useState("")
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsLoading(true)
    setError(null)
    
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      
      const data = await res.json()
      
      if (res.ok) {
        setIsSubmitted(true)
        setEmail("")
        setTimeout(() => setIsSubmitted(false), 3000)
      } else {
        setError(data.error || "Failed to join waitlist.")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="py-24 px-4 md:px-8 bg-background relative overflow-hidden flex flex-col items-center justify-center min-h-[60vh]">
      <div className="container mx-auto flex justify-center">
        <AnimatedSection className="w-full max-w-2xl">
          <GlowCard className="p-12 text-center flex flex-col items-center">
            
            {/* Lock Icon Visual */}
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-brand-glow/20 blur-2xl rounded-full group-hover:bg-brand-glow/30 transition-colors duration-500" />
              <div className="w-24 h-24 rounded-2xl bg-brand-dark border border-brand-glow/50 flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                <Lock className="w-10 h-10 text-brand-glow" />
              </div>
            </div>

            <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
              We're building the storefront.
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Exclusive Dexolaret merchandise and plug-and-play compute modules are launching soon. Join the waitlist for early access.
            </p>

            <form onSubmit={handleSubmit} className="flex w-full max-w-sm items-center space-x-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/50 border-card-border focus-visible:ring-brand-glow"
                disabled={isSubmitted || isLoading}
                required
              />
              <Button type="submit" disabled={isSubmitted || isLoading} className="bg-brand-glow hover:bg-brand-glow/90 text-black">
                {isLoading ? "Joining..." : isSubmitted ? "Added!" : "Join Waitlist"}
                {!isSubmitted && !isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            </form>
            {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

          </GlowCard>
        </AnimatedSection>
      </div>
    </section>
  )
}

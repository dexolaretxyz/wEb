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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsSubmitted(true)
    setTimeout(() => {
      setEmail("")
      setIsSubmitted(false)
    }, 3000)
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
                disabled={isSubmitted}
              />
              <Button type="submit" disabled={isSubmitted} className="bg-brand-glow hover:bg-brand-glow/90 text-black">
                {isSubmitted ? "Added!" : "Join Waitlist"}
                {!isSubmitted && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            </form>

          </GlowCard>
        </AnimatedSection>
      </div>
    </section>
  )
}

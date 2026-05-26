"use client"

import * as React from "react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { STATS } from "@/lib/constants"

export default function FutureSection() {
  return (
    <section className="bg-[#031505] text-center py-32 px-4 md:px-8 relative overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(34,197,94,0.4) 0%, transparent 70%)" }}
      />
      
      <div className="container mx-auto relative z-10">
        <AnimatedSection>
          <h2 className="font-grotesk text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight tracking-tight mb-16">
            The Future of Africa is Compute.<br className="hidden md:block" />
            <span className="text-brand-glow">The Future of Compute is Green.</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-5xl mx-auto">
          {STATS.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="flex flex-col items-center justify-center p-6 border border-card-border/30 bg-white/5 backdrop-blur-sm rounded-2xl">
                <span className="text-4xl md:text-5xl font-grotesk font-bold text-brand-glow mb-2">
                  {stat.value}
                </span>
                <span className="text-sm md:text-base text-muted-foreground uppercase tracking-widest font-mono">
                  {stat.label}
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

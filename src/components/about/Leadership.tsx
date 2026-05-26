"use client"

import * as React from "react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { GlowCard } from "@/components/shared/GlowCard"
import { SITE_CONFIG } from "@/lib/constants"

export default function Leadership() {
  return (
    <section className="py-24 px-4 md:px-8 bg-brand-card/30 relative">
      <div className="container mx-auto">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Leadership"
            heading="Guided by Vision"
            align="center"
          />
        </AnimatedSection>

        <div className="mt-12 flex justify-center">
          <AnimatedSection delay={0.1} className="w-full max-w-sm">
            <GlowCard className="p-8 flex flex-col items-center text-center group">
              {/* Avatar Placeholder */}
              <div className="w-32 h-32 rounded-full bg-brand-dark border-2 border-brand-glow/50 mb-6 overflow-hidden relative group-hover:border-brand-glow transition-colors">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-glow/20 to-transparent" />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-grotesk text-3xl font-bold text-brand-glow opacity-50">
                  SA
                </span>
              </div>
              
              <h3 className="font-grotesk text-2xl font-bold text-foreground mb-1">
                {SITE_CONFIG.founder}
              </h3>
              <p className="text-brand-glow text-sm font-mono tracking-wide uppercase mb-4">
                Founder & CEO
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Leading Dexolaret's mission to bridge Africa's infrastructure gap through sustainable, scalable energy-to-compute solutions.
              </p>

              <a 
                href="#" 
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-full bg-white/5 border border-card-border flex items-center justify-center text-muted-foreground hover:text-brand-glow hover:border-brand-glow/50 transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </GlowCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

"use client"

import * as React from "react"
import { Linkedin } from "lucide-react"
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
                <Linkedin className="w-5 h-5" />
              </a>
            </GlowCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

"use client"

import * as React from "react"
import { Mail, MapPin, Globe2 } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"
import { AnimatedSection } from "@/components/shared/AnimatedSection"

export default function ContactInfo() {
  return (
    <div className="flex flex-col h-full justify-between">
      <AnimatedSection>
        <div className="mb-12">
          <h2 className="font-grotesk text-3xl font-bold text-foreground mb-6">
            Direct Contact
          </h2>
          <div className="flex flex-col gap-6">
            <a 
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-4 text-muted-foreground hover:text-brand-glow transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-card-border flex items-center justify-center group-hover:border-brand-glow/50 transition-colors">
                <Mail className="w-5 h-5 text-brand-glow" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">Email</span>
                <span>{SITE_CONFIG.email}</span>
              </div>
            </a>
            
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-card-border flex items-center justify-center">
                <MapPin className="w-5 h-5 text-brand-glow" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">Headquarters</span>
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2} className="flex-1 flex items-end justify-center lg:justify-start">
        {/* Abstract glowing globe visual */}
        <div className="relative w-full max-w-[250px] aspect-square">
          <div className="absolute inset-0 bg-brand-glow/10 blur-[50px] rounded-full" />
          <div className="w-full h-full rounded-full border border-card-border flex items-center justify-center relative z-10 bg-brand-dark overflow-hidden">
            <Globe2 className="w-32 h-32 text-brand-glow/30" strokeWidth={1} />
            {/* Horizontal scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-glow/20 to-transparent h-[10%] animate-pulse" style={{ animationDuration: '3s', animationIterationCount: 'infinite' }} />
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}

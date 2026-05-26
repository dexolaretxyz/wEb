"use client"

import * as React from "react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { Sun, Server } from "lucide-react"

export default function OurStory() {
  return (
    <section className="py-24 px-4 md:px-8 bg-background relative">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column (Text) */}
          <div className="w-full lg:w-1/2">
            <AnimatedSection>
              <SectionHeader
                eyebrow="Our Story"
                heading="Bridging the Infrastructure Gap"
                align="left"
              />
              <div className="prose prose-invert max-w-none text-muted-foreground">
                <p className="mb-6 text-lg leading-relaxed">
                  Africa possesses immense renewable energy potential, yet faces a significant deficit in the digital infrastructure required to participate fully in the global digital economy. Dexolaret was founded to solve this paradox.
                </p>
                <p className="mb-6 text-lg leading-relaxed">
                  By co-locating hyperscale data centers directly at renewable power generation sites, we eliminate transmission losses and grid instability. We convert stranded electricity directly into high-value compute.
                </p>
                <p className="text-lg leading-relaxed">
                  Our mission is to build the foundational layer for Africa's technological renaissance — powering cloud, artificial intelligence, and blockchain networks with 100% clean energy.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column (Abstract Visual) */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <AnimatedSection delay={0.2} className="w-full max-w-md">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-card-border/50 bg-brand-card/50 backdrop-blur-md flex items-center justify-center p-8">
                {/* Decorative background grid */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(var(--card-border) 1px, transparent 1px), linear-gradient(90deg, var(--card-border) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}
                />
                
                {/* Visual Representation of Energy -> Compute */}
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-8">
                  <div className="w-20 h-20 rounded-full bg-energy/20 border border-energy flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.2)]">
                    <Sun className="w-10 h-10 text-energy animate-pulse" />
                  </div>
                  
                  {/* Connecting Line */}
                  <div className="flex-1 w-px bg-gradient-to-b from-energy via-brand-glow to-brand-glow relative">
                    {/* Animated energy packet */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-6 bg-white rounded-full shadow-[0_0_10px_#fff] animate-bounce" style={{ animationDuration: '2s' }} />
                  </div>
                  
                  <div className="w-32 h-20 rounded-lg bg-brand-glow/10 border border-brand-glow flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                    <Server className="w-10 h-10 text-brand-glow" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  )
}

"use client"

import * as React from "react"
import { Zap, MapPin, Leaf } from "lucide-react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { WHY_DEXOLARET } from "@/lib/constants"
import { GlowCard } from "@/components/shared/GlowCard"

const iconMap: Record<string, React.ElementType> = {
  Zap,
  MapPin,
  Leaf,
}

export default function WhyDexolaret() {
  return (
    <section className="py-24 px-4 md:px-8 bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column (Abstract Visual) */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <AnimatedSection>
              <div className="relative w-full max-w-md aspect-square rounded-full border border-card-border/50 flex items-center justify-center">
                {/* Outer decorative ring */}
                <div className="absolute inset-4 rounded-full border border-dashed border-brand-glow/20 animate-spin-slow" style={{ animationDuration: '30s' }} />
                
                {/* Middle ring */}
                <div className="absolute inset-12 rounded-full border border-card-border flex items-center justify-center bg-brand-card/50 backdrop-blur-sm">
                   {/* Inner glowing core */}
                   <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-brand-glow/20 to-energy/20 blur-xl absolute" />
                   <div className="w-24 h-24 rounded-full bg-brand-dark border border-brand-glow flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                     <span className="font-grotesk font-bold text-2xl tracking-tight text-white">DX</span>
                   </div>
                </div>
                
                {/* Floating nodes */}
                <div className="absolute top-0 right-1/4 w-4 h-4 rounded-full bg-brand-glow shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                <div className="absolute bottom-1/4 left-0 w-3 h-3 rounded-full bg-energy shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column (Content List) */}
          <div className="w-full lg:w-1/2">
            <AnimatedSection>
              <SectionHeader
                eyebrow="Why Choose Us"
                heading="Infrastructure Built Differently"
                align="left"
              />
            </AnimatedSection>

            <div className="flex flex-col gap-6 mt-8">
              {WHY_DEXOLARET.map((item, i) => {
                const Icon = iconMap[item.icon] || Zap
                return (
                  <AnimatedSection key={item.title} delay={i * 0.15}>
                    <GlowCard className="p-6 flex gap-4 border-card-border bg-transparent hover:bg-brand-card/50">
                      <div className="mt-1">
                        <div className="w-10 h-10 rounded-lg bg-brand-glow/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-brand-glow" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-grotesk text-lg font-bold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </GlowCard>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

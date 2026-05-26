"use client"

import * as React from "react"
import { Building2, Cloud, Cpu, Link as LinkIcon, Zap, Server } from "lucide-react"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { GlowCard } from "@/components/shared/GlowCard"
import { CORE_SERVICES } from "@/lib/constants"

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Cloud,
  Cpu,
  Link: LinkIcon,
  Zap,
  Server,
}

export default function ServiceList() {
  return (
    <section className="py-24 px-4 md:px-8 bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col gap-24 lg:gap-32">
          {CORE_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Server
            const isEven = index % 2 === 0

            return (
              <div 
                key={service.title}
                className={`flex flex-col gap-12 lg:gap-16 items-center ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                {/* Text Content */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <AnimatedSection delay={0.1}>
                    <div className="w-12 h-12 rounded-lg bg-brand-glow/10 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-brand-glow" />
                    </div>
                    <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-foreground mb-6">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                      {service.desc}
                    </p>
                    <ul className="flex flex-col gap-3">
                      <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-glow" /> High Availability
                      </li>
                      <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-glow" /> Renewable Powered
                      </li>
                      <li className="flex items-center gap-3 text-sm font-medium text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-glow" /> African Sovereign
                      </li>
                    </ul>
                  </AnimatedSection>
                </div>

                {/* Abstract Visual */}
                <div className="w-full lg:w-1/2">
                  <AnimatedSection delay={0.2} className="h-full">
                    <GlowCard className="aspect-video w-full flex items-center justify-center relative overflow-hidden bg-brand-dark/50 group">
                      {/* Glow Behind Icon */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-glow/20 blur-[80px] rounded-full group-hover:bg-brand-glow/30 transition-colors duration-500" />
                      
                      {/* Icon */}
                      <Icon className="w-32 h-32 text-brand-glow/80 relative z-10 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)] group-hover:scale-110 transition-transform duration-700 ease-out" strokeWidth={1} />
                      
                      {/* Grid Lines */}
                      <div 
                        className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{
                          backgroundImage: `linear-gradient(var(--brand-glow) 1px, transparent 1px), linear-gradient(90deg, var(--brand-glow) 1px, transparent 1px)`,
                          backgroundSize: '40px 40px'
                        }}
                      />
                    </GlowCard>
                  </AnimatedSection>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Building2, Cloud, Cpu, Link as LinkIcon, Zap, Server } from "lucide-react"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { GlowCard } from "@/components/shared/GlowCard"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { CORE_SERVICES } from "@/lib/constants"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Cloud,
  Cpu,
  Link: LinkIcon,
  Zap,
  Server,
}

export default function CoreServices() {
  return (
    <section className="py-24 px-4 md:px-8 bg-brand-card/30 relative">
      <div className="container mx-auto">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Core Services"
            heading="Five Pillars of Our Infrastructure"
            align="left"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {CORE_SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Server
            return (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <GlowCard className="p-8 h-full flex flex-col group hover:-translate-y-1">
                  <Icon className="w-8 h-8 text-brand-glow mb-6" />
                  <h3 className="font-grotesk text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {service.desc}
                  </p>
                </GlowCard>
              </AnimatedSection>
            )
          })}
        </div>

        <AnimatedSection delay={0.4} className="mt-16 flex justify-center lg:justify-start">
          <Link href="/services" className={cn(buttonVariants({ variant: "outline" }), "group border-card-border hover:border-brand-glow hover:bg-brand-glow/5")}>
              View All Services 
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}

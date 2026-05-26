"use client"

import * as React from "react"
import { Zap, ShieldCheck, TrendingUp } from "lucide-react"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { GlowCard } from "@/components/shared/GlowCard"
import { AnimatedSection } from "@/components/shared/AnimatedSection"

const items = [
  {
    icon: Zap,
    title: "Powering Connectivity",
    desc: "We place compute infrastructure inside underserved regions, turning local energy into connectivity for businesses and institutions.",
  },
  {
    icon: ShieldCheck,
    title: "Securing Data",
    desc: "Sovereign, locally-operated data centers mean African data stays in Africa — protected by African law and governance.",
  },
  {
    icon: TrendingUp,
    title: "Enabling Scale",
    desc: "From GPU clusters to blockchain nodes, our infrastructure scales to meet demand across the continent.",
  },
]

export default function WhatWeDo() {
  return (
    <section className="py-24 px-4 md:px-8 bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <AnimatedSection>
          <SectionHeader
            eyebrow="What We Do"
            heading="Solving Africa's Infrastructure Gap"
            align="center"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <GlowCard className="p-8 h-full flex flex-col items-start gap-4 text-left">
                <div className="w-12 h-12 rounded-lg bg-brand-glow/10 flex items-center justify-center mb-2">
                  <item.icon className="w-6 h-6 text-brand-glow" />
                </div>
                <h3 className="font-grotesk text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

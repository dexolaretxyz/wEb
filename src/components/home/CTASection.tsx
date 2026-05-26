"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { cn } from "@/lib/utils"

export default function CTASection() {
  return (
    <section className="py-24 px-4 md:px-8 bg-brand-card border-t border-card-border">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <h2 className="font-grotesk text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to scale your infrastructure?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Partner with Dexolaret to deploy high-performance, renewable-powered compute tailored for the African continent.
            </p>
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "bg-brand-glow hover:bg-brand-glow/90 text-black font-semibold group")}>
                Contact Our Team
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

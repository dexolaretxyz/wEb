import { Metadata } from "next"
import { GridBackground } from "@/components/shared/GridBackground"
import OurStory from "@/components/about/OurStory"
import Leadership from "@/components/about/Leadership"
import CTASection from "@/components/home/CTASection" // Reuse the CTA

export const metadata: Metadata = {
  title: "About | Dexolaret",
  description: "Learn about Dexolaret's mission to power Africa's digital infrastructure through renewable energy.",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* About Hero */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 bg-brand-dark overflow-hidden flex flex-col items-center text-center">
        <GridBackground />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none opacity-30"
          style={{ background: "radial-gradient(ellipse at top, rgba(34,197,94,0.15) 0%, transparent 70%)" }}
        />
        
        <div className="container mx-auto relative z-10 max-w-3xl">
          <h1 className="font-grotesk text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            About <span className="text-brand-glow">Dexolaret</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Pioneering the intersection of energy and compute in Africa.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <OurStory />
      <Leadership />
      <CTASection />
    </div>
  )
}

import { Metadata } from "next"
import { GridBackground } from "@/components/shared/GridBackground"
import ServiceList from "@/components/services/ServiceList"
import CTASection from "@/components/home/CTASection"

export const metadata: Metadata = {
  title: "Services | Dexolaret",
  description: "End-to-end infrastructure for the next generation of African tech. Explore our data center, cloud, AI, and blockchain compute services.",
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Services Hero */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 bg-brand-dark overflow-hidden flex flex-col items-center text-center">
        <GridBackground />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none opacity-20"
          style={{ background: "radial-gradient(ellipse at top, rgba(34,197,94,0.2) 0%, transparent 70%)" }}
        />
        
        <div className="container mx-auto relative z-10 max-w-4xl">
          <h1 className="font-grotesk text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Our <span className="text-brand-glow">Services</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            End-to-end infrastructure for the next generation of African tech.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <ServiceList />
      
      {/* Footer CTA */}
      <CTASection />
    </div>
  )
}

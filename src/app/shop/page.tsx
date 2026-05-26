import { Metadata } from "next"
import { GridBackground } from "@/components/shared/GridBackground"
import ComingSoon from "@/components/shop/ComingSoon"

export const metadata: Metadata = {
  title: "Shop | Dexolaret",
  description: "Exclusive Dexolaret hardware, merchandise, and plug-and-play compute modules. Coming soon.",
}

export default function ShopPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Shop Hero */}
      <section className="relative pt-32 pb-12 px-4 md:px-8 bg-brand-dark overflow-hidden flex flex-col items-center text-center">
        <GridBackground />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none opacity-20"
          style={{ background: "radial-gradient(ellipse at top, rgba(34,197,94,0.2) 0%, transparent 70%)" }}
        />
        
        <div className="container mx-auto relative z-10 max-w-4xl">
          <h1 className="font-grotesk text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Hardware & <span className="text-brand-glow">Merch</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Exclusive Dexolaret gear and plug-and-play compute modules.
          </p>
        </div>
      </section>

      {/* Coming Soon Content */}
      <ComingSoon />
    </div>
  )
}

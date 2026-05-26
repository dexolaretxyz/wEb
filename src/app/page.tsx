import Hero from "@/components/home/Hero"
import WhatWeDo from "@/components/home/WhatWeDo"
import CoreServices from "@/components/home/CoreServices"
import WhyDexolaret from "@/components/home/WhyDexolaret"
import FutureSection from "@/components/home/FutureSection"
import CTASection from "@/components/home/CTASection"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <WhatWeDo />
      <CoreServices />
      <WhyDexolaret />
      <FutureSection />
      <CTASection />
    </div>
  )
}

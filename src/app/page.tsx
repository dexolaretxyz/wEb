import Hero from "@/components/home/Hero"
import WhatWeDo from "@/components/home/WhatWeDo"
import CoreServices from "@/components/home/CoreServices"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <WhatWeDo />
      <CoreServices />
      {/* Other sections added in Steps 06–07 */}
    </div>
  )
}

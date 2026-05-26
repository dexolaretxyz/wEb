import { Metadata } from "next"
import { GridBackground } from "@/components/shared/GridBackground"
import ContactForm from "@/components/contact/ContactForm"
import ContactInfo from "@/components/contact/ContactInfo"

export const metadata: Metadata = {
  title: "Contact | Dexolaret",
  description: "Partner with us to build the future of African infrastructure. Get in touch with the Dexolaret team.",
}

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Contact Hero */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 bg-brand-dark overflow-hidden flex flex-col items-center text-center">
        <GridBackground />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none opacity-20"
          style={{ background: "radial-gradient(ellipse at top, rgba(34,197,94,0.2) 0%, transparent 70%)" }}
        />
        
        <div className="container mx-auto relative z-10 max-w-4xl">
          <h1 className="font-grotesk text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Get in <span className="text-brand-glow">Touch</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Partner with us to build the future of African infrastructure.
          </p>
        </div>
      </section>

      {/* Contact Main Section */}
      <section className="py-24 px-4 md:px-8 bg-background relative">
        <div className="container mx-auto">
          <div className="flex flex-col-reverse lg:flex-row gap-16">
            <div className="w-full lg:w-1/3">
              <ContactInfo />
            </div>
            <div className="w-full lg:w-2/3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

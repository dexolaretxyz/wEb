"use client"

import * as React from "react"
import emailjs from "@emailjs/browser"
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { GlowCard } from "@/components/shared/GlowCard"

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle")
  const formRef = React.useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    setIsSubmitting(true)
    setStatus("idle")

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    // If env vars are missing, mock the submission for demo purposes
    if (!serviceId || !templateId || !publicKey) {
      setTimeout(() => {
        setIsSubmitting(false)
        setStatus("success")
        formRef.current?.reset()
      }, 1500)
      return
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setStatus("success")
      formRef.current.reset()
    } catch (error) {
      console.error("EmailJS Error:", error)
      setStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <GlowCard className="p-8 md:p-10">
      <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</label>
            <Input id="name" name="name" required placeholder="Jane Doe" className="bg-background border-card-border" />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
            <Input id="email" name="email" type="email" required placeholder="jane@company.com" className="bg-background border-card-border" />
          </div>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="company" className="text-sm font-medium text-foreground">Company (Optional)</label>
          <Input id="company" name="company" placeholder="Acme Inc." className="bg-background border-card-border" />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
          <Textarea 
            id="message" 
            name="message" 
            required 
            placeholder="How can we help you build?" 
            rows={5}
            className="bg-background border-card-border resize-none" 
          />
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full bg-brand-glow hover:bg-brand-glow/90 text-black font-semibold mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...
            </>
          ) : (
            <>
              Send Message <Send className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        {status === "success" && (
          <div className="flex items-center gap-2 text-brand-glow text-sm font-medium bg-brand-glow/10 p-3 rounded-md">
            <CheckCircle2 className="w-5 h-5" /> Message sent successfully. We'll be in touch soon.
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-2 text-destructive text-sm font-medium bg-destructive/10 p-3 rounded-md">
            <AlertCircle className="w-5 h-5" /> Something went wrong. Please try again later.
          </div>
        )}
      </form>
    </GlowCard>
  )
}

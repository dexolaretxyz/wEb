'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

interface FormData {
  name: string
  email: string
  company: string
  enquiryType: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    enquiryType: 'General Enquiry',
    message: '',
  })
  const [loading, setLoading]   = useState(false)
  const [success, setSuccess]   = useState(false)
  const [error, setError]       = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Client-side validation
    if (!formData.name.trim()) {
      setError('Please enter your full name.')
      setLoading(false)
      return
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      setLoading(false)
      return
    }
    if (!formData.message.trim()) {
      setError('Please enter a message.')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          enquiryType: 'General Enquiry',
          message: '',
        })
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  // Success state
  if (success) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-xl border border-[#1a3d1c] bg-[#0c1a0d]">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6">
          <CheckCircle size={32} className="text-green-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3 font-grotesk">
          Message Sent!
        </h3>
        <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-2">
          Thank you for reaching out. We have received your message and will respond within 2 business days.
        </p>
        <p className="text-gray-500 text-xs">
          A confirmation has been sent to your email.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-8 text-sm text-green-400 hover:text-green-300 underline underline-offset-4 transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Name + Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Full Name <span className="text-green-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Email Address <span className="text-green-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            required
            className="px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all"
          />
        </div>
      </div>

      {/* Company + Enquiry Type row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Company <span className="text-gray-600 font-normal normal-case">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your organisation"
            className="px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="enquiryType" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={formData.enquiryType}
            onChange={handleChange}
            className="px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all appearance-none cursor-pointer"
          >
            <option value="General Enquiry">General Enquiry</option>
            <option value="Partnership">Partnership</option>
            <option value="Investment">Investment</option>
            <option value="Services">Services</option>
            <option value="Press">Press</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Message <span className="text-green-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project, infrastructure needs, or how we can work together..."
          required
          rows={5}
          className="px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all resize-none"
        />
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30">
          <AlertCircle size={16} className="text-red-400 shrink-0" />
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-green-500 text-black font-semibold text-sm hover:bg-green-400 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] mt-2"
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>

      <p className="text-xs text-gray-600 text-center">
        We aim to respond within 2 business days.
      </p>
    </form>
  )
}

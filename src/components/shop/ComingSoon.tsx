'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

export default function ComingSoon() {
  const [email, setEmail]     = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setEmail('')
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-8">
          ⚡ Coming Soon
        </span>

        {/* Heading */}
        <h1 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
          Hardware & Compute<br />Marketplace
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          We're finalising partnerships to bring you enterprise servers,
          compute hardware, and GPU nodes. Be the first to know when we launch.
        </p>

        {/* Form */}
        {success ? (
          <div className="flex flex-col items-center gap-4 py-8 px-6 rounded-xl border border-green-500/30 bg-green-500/5">
            <CheckCircle size={40} className="text-green-400" />
            <h3 className="text-lg font-semibold text-white">You're on the list!</h3>
            <p className="text-gray-400 text-sm">
              We'll notify you at <span className="text-green-400">{email || 'your email'}</span> when we launch.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(null) }}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-[#0c1a0d] border border-[#1a3d1c] text-white placeholder-gray-600 text-sm focus:outline-none focus:border-green-500/60 focus:ring-1 focus:ring-green-500/20 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-green-500 text-black font-semibold text-sm hover:bg-green-400 disabled:opacity-60 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>Notify Me <ArrowRight size={16} /></>
                )}
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <p className="text-xs text-gray-600">
              No spam. Just a launch notification.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

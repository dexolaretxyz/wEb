"use client"

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Shield, Leaf, Globe } from 'lucide-react'
import ContainerHero from '@/components/home/ContainerHero'

export default function Hero() {
  const shouldReduce = useReducedMotion()

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center">

      {/* ── VIDEO BACKGROUND ── */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/hero-poster.jpg"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay — makes text readable */}
        <div className="absolute inset-0 bg-[#060d07]/75" />

        {/* Green gradient overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060d07] via-transparent to-[#060d07]/40" />

        {/* Subtle green radial glow behind headline area */}
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[800px] h-[600px] opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, #032b0a 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ── DOT GRID OVERLAY ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#22c55e" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* Left column — text */}
          <div className="flex-1 max-w-2xl">

          {/* Eyebrow badge */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 text-xs font-semibold tracking-wider uppercase">
              <span className="text-amber-400">⚡</span>
              Africa&apos;s Compute Infrastructure
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={shouldReduce ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-grotesk text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
          >
            Powering Africa&apos;s{' '}
            <span className="text-green-400">
              Digital Infrastructure
            </span>{' '}
            Through Energy
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={shouldReduce ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl"
          >
            We build renewable-powered data centers that convert electricity
            into scalable compute for cloud, AI, and blockchain.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-green-500 text-black font-semibold text-sm hover:bg-green-400 transition-all duration-200 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              Get in Touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white font-semibold text-sm hover:border-green-400/50 hover:text-green-400 transition-all duration-200"
            >
              Learn More
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 text-sm text-gray-400"
          >
            <span className="flex items-center gap-2">
              <Shield size={15} className="text-green-400" />
              Sovereign Data
            </span>
            <span className="text-gray-600">·</span>
            <span className="flex items-center gap-2">
              <Leaf size={15} className="text-green-400" />
              Renewable Powered
            </span>
            <span className="text-gray-600">·</span>
            <span className="flex items-center gap-2">
              <Globe size={15} className="text-green-400" />
              Built for Africa
            </span>
          </motion.div>
        </div>

          {/* Right column — container illustration */}
          <div className="flex-1 w-full max-w-lg">
            <ContainerHero />
          </div>

        </div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}

"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, ChevronDown, ShieldCheck, Leaf, Globe2, Server, Cpu, Link as LinkIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-dark">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-brand-dark">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Dark Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-[#060d07]/70" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 pt-12 lg:pt-0">
        
        {/* Left Column */}
        <motion.div 
          className="flex-1 w-full lg:w-[60%] flex flex-col items-center text-center lg:items-start lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-energy/30 bg-energy/10 text-energy text-xs font-mono tracking-wide">
              <span>⚡</span> Africa&apos;s Compute Infrastructure
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="font-grotesk text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Powering Africa&apos;s <br className="hidden md:block" />
            <span className="text-brand-glow">Digital Infrastructure</span> <br className="hidden md:block" />
            Through Energy
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-8 leading-relaxed"
          >
            We build renewable-powered data centers that convert electricity into scalable compute for cloud, AI, and blockchain.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto">
            <Link href="/services" className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto bg-brand-glow hover:bg-brand-glow/90 text-black font-semibold")}>
                Explore Infrastructure
            </Link>
            <Link href="/about" className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "w-full sm:w-auto text-white hover:text-brand-glow group")}>
                Learn More <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-muted-foreground font-medium"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-glow" /> Sovereign Data
            </span>
            <span className="hidden sm:inline text-card-border">•</span>
            <span className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-brand-glow" /> Renewable Powered
            </span>
            <span className="hidden sm:inline text-card-border">•</span>
            <span className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-brand-glow" /> Built for Africa
            </span>
          </motion.div>
        </motion.div>

        {/* Right Column (Abstract Illustration) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 w-full lg:w-[40%] flex justify-center relative min-h-[400px] items-center"
        >
          {/* Central Node */}
          <div className="absolute w-24 h-24 bg-brand-dark border border-brand-glow/50 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.2)] z-20">
            <Server className="w-10 h-10 text-brand-glow" />
          </div>

          {/* Orbiting Cards */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[300px] h-[300px] border border-card-border/50 rounded-full flex items-center justify-center z-10"
          >
            {/* Card 1: AI Compute */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 bg-brand-card border border-brand-border px-4 py-2 rounded-lg shadow-lg flex items-center gap-2"
            >
              <Cpu className="w-4 h-4 text-energy" />
              <span className="text-xs font-mono text-white">AI Compute</span>
            </motion.div>

            {/* Card 2: Blockchain */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-2 bg-brand-card border border-brand-border px-4 py-2 rounded-lg shadow-lg flex items-center gap-2"
            >
              <LinkIcon className="w-4 h-4 text-brand-glow" />
              <span className="text-xs font-mono text-white">Blockchain</span>
            </motion.div>

            {/* Card 3: Cloud */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -right-8 -translate-y-1/2 bg-brand-card border border-brand-border px-4 py-2 rounded-lg shadow-lg flex items-center gap-2"
            >
              <Globe2 className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono text-white">Cloud PaaS</span>
            </motion.div>
          </motion.div>
          
          {/* Inner orbital ring */}
          <div className="absolute w-[180px] h-[180px] border border-dashed border-card-border/30 rounded-full z-0" />
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-brand-glow" />
        </motion.div>
      </motion.div>

    </section>
  )
}

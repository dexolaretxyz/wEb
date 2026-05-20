import * as React from "react"
import Link from "next/link"
import { Zap, Mail, MapPin, Linkedin, Twitter } from "lucide-react"
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#060d07] border-t border-card-border relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-glow/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Col 1: Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <Zap className="w-6 h-6 text-brand-glow" />
              <span className="font-grotesk font-bold text-2xl tracking-tight text-white">
                Dexolaret
              </span>
            </Link>
            <p className="text-muted-foreground max-w-xs mt-2">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-muted-foreground/60 mt-4">
              &copy; {currentYear} Dexolaret. All rights reserved.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-4 md:pl-8">
            <h3 className="font-grotesk font-semibold text-white tracking-wide uppercase text-sm mb-2">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-brand-glow transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-grotesk font-semibold text-white tracking-wide uppercase text-sm mb-2">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-brand-glow transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4 text-brand-glow/70 group-hover:text-brand-glow" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-brand-glow/70" />
                {SITE_CONFIG.location}
              </li>
            </ul>

            <div className="flex items-center gap-4 mt-4">
              <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-mono text-brand-glow/80">
            Built in Africa. For Africa.
          </p>
        </div>
      </div>
    </footer>
  )
}

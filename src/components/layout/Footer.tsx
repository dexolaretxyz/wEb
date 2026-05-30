import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin } from "lucide-react"
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants"
import SocialIcons from "@/components/shared/SocialIcons"

export default function Footer() {
  return (
    <footer className="bg-[#060d07] border-t border-[#1a3d1c]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Col 1 — Logo + tagline */}
          <div className="flex flex-col gap-4">
            <Image
              src="/logo.png"
              alt="Dexolaret"
              width={130}
              height={36}
              className="h-8 w-auto"
            />
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Renewable-powered data centers and compute platforms for Africa's digital economy.
            </p>
            <SocialIcons className="mt-2" iconSize={18} />
          </div>

          {/* Col 2 — Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-400 transition-colors"
                >
                  <Mail size={16} />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={16} />
                {SITE_CONFIG.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#1a3d1c] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Dexolaret. All rights reserved.
          </p>
          <p className="text-xs text-green-700 font-medium">
            Built in Africa. For Africa.
          </p>
        </div>
      </div>
    </footer>
  )
}

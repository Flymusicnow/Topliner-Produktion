'use client'

import { useCallback } from 'react'

const footerLinks = [
  { label: 'Tjänster', href: '#tjanster' },
  { label: 'Paket', href: '#paket' },
  { label: 'Process', href: '#process' },
  { label: 'Om', href: '#om' },
  { label: 'Boka', href: '#boka' },
]

export default function Footer() {
  const handleScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        window.history.pushState(null, '', href)
      }
    },
    []
  )

  return (
    <footer
      className="bg-footer border-t border-border py-16 px-4 sm:px-6 lg:px-8"
      aria-label="Footer"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-10">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleScroll(e, '#top')}
            className="flex flex-col items-center leading-none group"
            aria-label="Topliner Production – till toppen"
          >
            <span className="text-white font-sans font-bold tracking-[0.25em] text-lg uppercase group-hover:text-gold transition-colors duration-200">
              TOPLINER
            </span>
            <span className="text-gold font-sans text-xs tracking-[0.3em] uppercase">
              PRODUCTION
            </span>
          </a>

          {/* Tagline */}
          <p className="font-sans text-sm text-text-muted tracking-wide text-center">
            Professionell musikproduktion sedan 2020
          </p>

          {/* Email */}
          <a
            href="mailto:info@toplinerproduction.se"
            className="font-sans text-sm text-text-muted hover:text-gold transition-colors duration-200"
          >
            info@toplinerproduction.se
          </a>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="font-sans text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-6" aria-label="Sociala medier">
            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              className="text-text-muted hover:text-gold transition-colors duration-200"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className="w-5 h-5"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* Spotify */}
            <a
              href="#"
              aria-label="Spotify"
              className="text-text-muted hover:text-gold transition-colors duration-200"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.623.623 0 0 1-.277-1.215c3.809-.87 7.076-.496 9.712 1.115a.623.623 0 0 1 .207.857zm1.223-2.723a.78.78 0 0 1-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.78.78 0 0 1-.966-.519.78.78 0 0 1 .519-.966c3.632-1.102 8.147-.568 11.228 1.322a.78.78 0 0 1 .256 1.072zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71a.937.937 0 1 1-.543-1.793c3.532-1.072 9.404-.865 13.115 1.338a.937.937 0 0 1-.955 1.611z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-text-muted hover:text-gold transition-colors duration-200"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          {/* Divider */}
          <div className="w-full border-t border-border" />

          {/* Copyright */}
          <p className="font-sans text-xs text-text-muted text-center">
            © 2026 Topliner Production. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'

const navLinks = [
  { label: 'Tjänster', href: '#tjanster' },
  { label: 'Paket', href: '#paket' },
  { label: 'Så går det till', href: '#process' },
  { label: 'Boka', href: '#boka' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        window.history.pushState(null, '', href)
      }
      setMenuOpen(false)
    },
    []
  )

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex flex-col leading-none group"
            aria-label="Topliner Production – till toppen"
          >
            <span className="text-white font-sans font-bold tracking-[0.2em] text-sm md:text-base uppercase group-hover:text-gold transition-colors duration-200">
              TOPLINER
            </span>
            <span className="text-gold font-sans text-[10px] md:text-xs tracking-[0.25em] uppercase">
              PRODUCTION
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`font-sans text-sm tracking-wide transition-colors duration-200 ${
                  link.href === '#boka'
                    ? 'bg-gold text-bg px-5 py-2 rounded font-semibold hover:bg-gold-hover gold-glow transition-all duration-200'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] group"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Stäng meny' : 'Öppna meny'}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-text-primary transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile fullscreen overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-bg flex flex-col justify-center items-center transition-all duration-300 md:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`font-serif text-2xl transition-colors duration-200 ${
                link.href === '#boka'
                  ? 'text-gold hover:text-gold-hover'
                  : 'text-text-primary hover:text-gold'
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* Language toggle (visual only) */}
          <div className="flex items-center gap-4 mt-4 border border-border rounded-full px-4 py-2">
            <button className="text-sm font-sans text-text-primary font-semibold">
              Svenska
            </button>
            <span className="text-border">|</span>
            <button className="text-sm font-sans text-text-muted hover:text-text-primary transition-colors">
              English
            </button>
          </div>
        </nav>
      </div>
    </>
  )
}

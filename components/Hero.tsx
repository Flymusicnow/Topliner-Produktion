'use client'

import { useCallback, useEffect, useRef } from 'react'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.aos-init')
            els.forEach((el, i) => {
              setTimeout(() => el.classList.add('aos-animate'), i * 120)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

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
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex items-center justify-center min-h-screen w-full overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image via CSS — Unsplash cinematic studio */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=2000&q=80')",
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.85))',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20">
        {/* Gold label */}
        <p className="font-sans text-xs md:text-sm tracking-[0.3em] text-gold uppercase mb-6 aos-init">
          TOPLINER PRODUCTION
        </p>

        {/* H1 */}
        <h1
          className="font-serif text-[2.5rem] leading-[1.15] md:text-[4rem] lg:text-[5rem] text-text-primary mb-6 aos-init"
          style={{ animationDelay: '0.1s' }}
        >
          Din musik.
          <br />
          <em>Producerad för att fastna.</em>
        </h1>

        {/* Subtext */}
        <p
          className="font-sans text-base md:text-lg text-text-muted max-w-2xl mb-10 leading-relaxed aos-init"
          style={{ animationDelay: '0.2s' }}
        >
          Professionell studio för artister, labels och företag — inspelning,
          produktion, mixing, mastering &amp; soundtracks.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto aos-init"
          style={{ animationDelay: '0.3s' }}
        >
          <a
            href="#boka"
            onClick={(e) => handleScroll(e, '#boka')}
            className="w-full sm:w-auto bg-gold text-bg font-sans font-semibold px-8 py-3.5 rounded text-sm tracking-wide hover:bg-gold-hover transition-all duration-200 gold-glow text-center"
          >
            Boka session
          </a>
          <a
            href="#paket"
            onClick={(e) => handleScroll(e, '#paket')}
            className="w-full sm:w-auto border border-white text-white font-sans font-semibold px-8 py-3.5 rounded text-sm tracking-wide hover:border-gold hover:text-gold transition-all duration-200 text-center"
          >
            Se paket &amp; priser
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#tjanster"
          onClick={(e) => handleScroll(e, '#tjanster')}
          className="flex flex-col items-center gap-2 text-text-muted hover:text-gold transition-colors duration-200"
          aria-label="Scrolla ner till tjänster"
        >
          <span className="font-sans text-xs tracking-widest uppercase">
            Utforska
          </span>
          <svg
            className="animate-bounce w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}

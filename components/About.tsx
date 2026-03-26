'use client'

import { useEffect, useRef, useCallback } from 'react'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate')
          }
        })
      },
      { threshold: 0.1 }
    )

    const els = sectionRef.current?.querySelectorAll('.aos-init')
    els?.forEach((el) => observer.observe(el))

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
      id="om"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
          {/* Left: portrait */}
          <div className="aos-init order-2 md:order-1">
            <div
              className="relative w-full max-w-sm mx-auto md:mx-0"
              style={{ aspectRatio: '3/4' }}
            >
              {/* Dark portrait placeholder with subtle gold border */}
              <div className="w-full h-full rounded-lg border border-gold/30 overflow-hidden bg-bg">
                {/* Placeholder gradient simulating dark portrait */}
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      'linear-gradient(160deg, #1a1810 0%, #0d0d0a 40%, #0a0a0a 100%)',
                  }}
                >
                  {/* Decorative music waveform SVG */}
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      viewBox="0 0 120 80"
                      fill="none"
                      className="w-32 opacity-20"
                      aria-hidden="true"
                    >
                      <rect x="0" y="30" width="8" height="20" rx="4" fill="#c9a84c" />
                      <rect x="14" y="20" width="8" height="40" rx="4" fill="#c9a84c" />
                      <rect x="28" y="10" width="8" height="60" rx="4" fill="#c9a84c" />
                      <rect x="42" y="22" width="8" height="36" rx="4" fill="#c9a84c" />
                      <rect x="56" y="5" width="8" height="70" rx="4" fill="#c9a84c" />
                      <rect x="70" y="18" width="8" height="44" rx="4" fill="#c9a84c" />
                      <rect x="84" y="28" width="8" height="24" rx="4" fill="#c9a84c" />
                      <rect x="98" y="22" width="8" height="36" rx="4" fill="#c9a84c" />
                      <rect x="112" y="32" width="8" height="16" rx="4" fill="#c9a84c" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Gold accent corner */}
              <div
                className="absolute -bottom-3 -right-3 w-24 h-24 border-b-2 border-r-2 border-gold rounded-br-lg"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right: text */}
          <div className="order-1 md:order-2 flex flex-col gap-6">
            <div className="aos-init">
              <p className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
                PRODUCENTEN BAKOM TOPLINER
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-text-primary leading-tight">
                Musik skapad med precision och känsla
              </h2>
            </div>

            <p className="font-sans text-base text-text-muted leading-relaxed aos-init">
              Topliner Production är en professionell studio för artister, labels
              och företag som tar musik på allvar. Vi kombinerar kreativ precision
              med kommersiellt fokus — från inspelning och produktion till
              soundtracks för film och reklam.
            </p>

            <p className="font-sans text-base text-text-muted leading-relaxed aos-init">
              Varje projekt behandlas individuellt. Du väljer nivå av kreativt
              stöd — från ren teknisk inspelning till full artistisk
              samproduktion.
            </p>

            <div className="aos-init">
              <a
                href="#boka"
                onClick={(e) => handleScroll(e, '#boka')}
                className="inline-flex items-center gap-2 text-gold font-sans font-semibold text-base hover:text-gold-hover transition-colors duration-200 group"
              >
                Boka en session
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

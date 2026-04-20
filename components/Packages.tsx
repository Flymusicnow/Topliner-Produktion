'use client'

import { useEffect, useRef, useCallback } from 'react'

export default function Packages() {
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
      { threshold: 0.08 }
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
      id="paket"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20 aos-init">
          <p className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
            Paket &amp; Priser
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-text-primary">
            Tre sätt att arbeta med oss
          </h2>
        </div>

        {/* Cards — stack on mobile, 3 col on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* CARD 1 — Studio Session */}
          <div className="aos-init bg-bg border border-border rounded-lg p-8 flex flex-col gap-6 hover:-translate-y-1 transition-transform duration-200">
            <div>
              <p className="font-sans text-xs tracking-[0.25em] text-text-muted uppercase mb-2">
                Paket 1
              </p>
              <h3 className="font-serif text-2xl text-text-primary mb-1">
                Studio Session
              </h3>
              <p className="font-sans text-sm text-gold tracking-wide">
                Teknisk inspelning
              </p>
            </div>

            <p className="font-sans text-sm text-text-muted leading-relaxed">
              För dig som vet vad du vill spela in. Jag ansvarar för inspelning
              och teknisk kvalitet medan du leder det kreativa innehållet.
            </p>

            {/* Passar för */}
            <div>
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-3">
                Passar för
              </p>
              <ul className="space-y-2">
                {[
                  'Lägga vox på färdig beat',
                  'Spela in band',
                  'Spela in kör',
                  'Fortsätta på befintligt projekt',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5 shrink-0">
                      <svg
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" />
                      </svg>
                    </span>
                    <span className="font-sans text-sm text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priser */}
            <div className="border-t border-border pt-6">
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">
                Priser
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-text-muted">Timme</span>
                  <span className="font-sans text-sm font-semibold text-text-primary">950 kr/h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-text-muted">4 timmar</span>
                  <span className="font-sans text-sm font-semibold text-text-primary">3 200 kr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-text-muted">8 timmar</span>
                  <span className="font-sans text-sm font-semibold text-text-primary">5 900 kr</span>
                </div>
              </div>
            </div>

            {/* Ingår */}
            <div>
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-3">
                Ingår
              </p>
              <ul className="space-y-2">
                {[
                  'Professionell studio',
                  'Inspelning & teknisk hantering',
                  'Grundläggande mixbalans',
                  'Fil-export',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5 shrink-0">
                      <svg
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" />
                      </svg>
                    </span>
                    <span className="font-sans text-sm text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#boka"
              onClick={(e) => handleScroll(e, '#boka')}
              className="mt-auto border border-gold text-gold font-sans font-semibold text-sm py-3 px-6 rounded text-center hover:bg-gold hover:text-bg transition-all duration-200"
            >
              Boka Studio Session
            </a>
          </div>

          {/* CARD 2 — Producer Session (featured) */}
          <div className="aos-init relative bg-bg border-2 border-gold rounded-lg p-8 flex flex-col gap-6 hover:-translate-y-1 transition-transform duration-200 shadow-[0_0_40px_rgba(201,168,76,0.12)]">
            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="bg-gold text-bg font-sans font-bold text-xs px-4 py-1.5 rounded-full tracking-wide whitespace-nowrap">
                Mest populär
              </span>
            </div>

            <div>
              <p className="font-sans text-xs tracking-[0.25em] text-text-muted uppercase mb-2">
                Paket 2
              </p>
              <h3 className="font-serif text-2xl text-text-primary mb-1">
                Producer Session
              </h3>
              <p className="font-sans text-sm text-gold tracking-wide">
                Kreativ utveckling
              </p>
            </div>

            <p className="font-sans text-sm text-text-muted leading-relaxed">
              För dig som vill utveckla låten tillsammans med producent. Vi
              arbetar aktivt med struktur, sound, arrangemang och riktning.
            </p>

            {/* Passar för */}
            <div>
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-3">
                Passar för
              </p>
              <ul className="space-y-2">
                {[
                  'Bygga beat från scratch',
                  'Utveckla ofärdig låt',
                  'Omstrukturera refräng eller arrangemang',
                  'Forma artistens sound',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5 shrink-0">
                      <svg
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" />
                      </svg>
                    </span>
                    <span className="font-sans text-sm text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priser */}
            <div className="border-t border-border pt-6">
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-4">
                Priser
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-text-muted">4 timmar</span>
                  <span className="font-sans text-sm font-semibold text-text-primary">4 500 kr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-text-muted">8 timmar</span>
                  <span className="font-sans text-sm font-semibold text-text-primary">8 500 kr</span>
                </div>
              </div>
            </div>

            {/* Ingår */}
            <div>
              <p className="font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-3">
                Ingår
              </p>
              <ul className="space-y-2">
                {[
                  'Aktiv produktion',
                  'Arrangemangsstöd',
                  'Strukturjustering',
                  'Grundmix',
                  'Kreativ riktning',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5 shrink-0">
                      <svg
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" />
                      </svg>
                    </span>
                    <span className="font-sans text-sm text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#boka"
              onClick={(e) => handleScroll(e, '#boka')}
              className="mt-auto bg-gold text-bg font-sans font-semibold text-sm py-3 px-6 rounded text-center hover:bg-gold-hover transition-all duration-200 gold-glow"
            >
              Boka Producer Session
            </a>
          </div>

          {/* CARD 3 — Resultatpaket */}
          <div className="aos-init bg-bg border border-border rounded-lg p-8 flex flex-col gap-6 hover:-translate-y-1 transition-transform duration-200">
            <div>
              <p className="font-sans text-xs tracking-[0.25em] text-text-muted uppercase mb-2">
                Paket 3
              </p>
              <h3 className="font-serif text-2xl text-text-primary mb-1">
                Resultatpaket
              </h3>
              <p className="font-sans text-sm text-gold tracking-wide">
                Färdig låt klar för release
              </p>
            </div>

            <p className="font-sans text-sm text-text-muted leading-relaxed">
              För dig som vill ha en definierad leverans. Vi arbetar mot ett
              tydligt slutmål med fast omfattning.
            </p>

            {/* Priser */}
            <div className="border-t border-border pt-6 flex flex-col gap-5">
              {[
                {
                  name: 'Record Your Song',
                  price: '8 900 kr',
                  desc: '1 låt — Demo levereras inom 5 arbetsdagar från session',
                },
                {
                  name: 'Radio-Ready',
                  price: '18 000 kr',
                  desc: '1 låt — Full produktion + mix + master. Leverans inom 14 arbetsdagar',
                },
                {
                  name: 'EP Package',
                  price: '45 000 kr',
                  desc: '3 låtar — Produktion + mix + master. 50% förskott',
                },
              ].map((pkg) => (
                <div key={pkg.name} className="bg-surface rounded-lg p-4 border border-border">
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-sans text-sm font-semibold text-text-primary">
                      {pkg.name}
                    </span>
                    <span className="font-sans text-sm font-bold text-gold ml-4 shrink-0">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-text-muted leading-relaxed">
                    {pkg.desc}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#boka"
              onClick={(e) => handleScroll(e, '#boka')}
              className="mt-auto border border-gold text-gold font-sans font-semibold text-sm py-3 px-6 rounded text-center hover:bg-gold hover:text-bg transition-all duration-200"
            >
              Få offert
            </a>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center mt-12 font-serif italic text-gold text-sm md:text-base aos-init">
          Alla projekt prissätts individuellt. Kontakta oss för skräddarsydd offert.
        </p>
      </div>
    </section>
  )
}

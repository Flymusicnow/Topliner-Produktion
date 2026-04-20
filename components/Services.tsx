'use client'

import { useEffect, useRef } from 'react'

const services = [
  {
    title: 'Musikproduktion',
    description:
      'Beats, arrangemang och full produktion från grunden. Vi bygger ditt sound tillsammans — från idé till färdig låt.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
        />
      </svg>
    ),
  },
  {
    title: 'Mixing & Mastering',
    description:
      'Din låt mixad och mastrad för streaming, radio och release. Leverans inom överenskommet fönster.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 9h16.5m-16.5 6.75h16.5M9 3.75v16.5M15 3.75v16.5"
        />
      </svg>
    ),
  },
  {
    title: 'Soundtracks & Jinglar',
    description:
      'Musik för film, TV, reklam och content. Skräddarsydd komposition med kommersiellt fokus.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125v-5.25c0-.621.504-1.125 1.125-1.125H12m0-7.5V3.375m0 0a1.125 1.125 0 011.125-1.125h4.5a1.125 1.125 0 011.125 1.125v8.25m-10.5 0H4.875M12 3.375L16.125 7.5M12 3.375v4.125m4.125 0H21m-4.875 0h-4.5"
        />
      </svg>
    ),
  },
  {
    title: 'Låtskrivning & Toplining',
    description:
      'Melodier, texter och refränger som fastnar. För dig som vill stärka låtens kärna.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-8 h-8"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
        />
      </svg>
    ),
  },
]

export default function Services() {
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

  return (
    <section
      id="tjanster"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20 aos-init">
          <p className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
            Tjänster
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-text-primary">
            Vad vi skapar tillsammans
          </h2>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="aos-init bg-surface border border-border rounded-lg p-8 flex flex-col gap-5 hover:border-gold transition-colors duration-300 group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Icon */}
              <div className="text-gold group-hover:scale-110 transition-transform duration-200 w-fit">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl md:text-2xl text-text-primary">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Boka',
    description: 'Fyll i formuläret och berätta om ditt projekt.',
  },
  {
    number: '02',
    title: 'Intag',
    description: 'Vi pratar igenom mål, budget och tidsplan.',
  },
  {
    number: '03',
    title: 'Session',
    description: 'Vi skapar tillsammans i studion.',
  },
  {
    number: '04',
    title: 'Produktion',
    description: 'Jag finsliper och färdigställer låten.',
  },
  {
    number: '05',
    title: 'Revision',
    description: 'Du lyssnar och vi justerar tills det sitter.',
  },
  {
    number: '06',
    title: 'Release',
    description: 'Klar för streaming, film eller broadcast.',
  },
]

export default function Process() {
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

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-bg"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20 aos-init">
          <p className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
            Arbetsprocess
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-text-primary">
            Så går det till
          </h2>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden flex flex-col">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="aos-init flex gap-5"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Left: circle + connector line */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center bg-bg z-10">
                  <span className="font-sans text-gold text-xs font-bold">
                    {step.number}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-border my-1 min-h-[2rem]" aria-hidden="true" />
                )}
              </div>

              {/* Right: text */}
              <div className={`pb-10 pt-2 ${i === steps.length - 1 ? 'pb-0' : ''}`}>
                <h3 className="font-sans font-bold text-text-primary text-base mb-1">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: horizontal row with connector lines between circles */}
        <div className="hidden md:block">
          {/* Top row: circles connected by lines */}
          <div className="flex items-center mb-8">
            {steps.map((step, i) => (
              <div key={step.number} className="flex items-center flex-1">
                {/* Circle */}
                <div
                  className="aos-init shrink-0 w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center bg-bg"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <span className="font-sans text-gold text-sm font-bold">
                    {step.number}
                  </span>
                </div>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px bg-border" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom row: text labels aligned with circles */}
          <div className="flex">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="aos-init flex-1 pr-4"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <h3 className="font-sans font-bold text-text-primary text-sm mb-1.5">
                  {step.title}
                </h3>
                <p className="font-sans text-xs text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

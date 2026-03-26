'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'

type FormValues = {
  sessionType: string
  name: string
  email: string
  phone: string
  message: string
}

const sessionTypes = [
  'Studio Session',
  'Producer Session',
  'Resultatpaket',
  'Soundtrack & Jingel',
  'Annat',
]

const inputClass =
  'w-full bg-bg border border-border rounded px-4 py-3 font-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-200'

const errorClass = 'border-red-500 focus:border-red-500 focus:ring-red-500/20'

export default function Booking() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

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

  const onSubmit: SubmitHandler<FormValues> = async () => {
    // Simulate a short delay for UX
    await new Promise((res) => setTimeout(res, 600))
    setSubmitted(true)
  }

  return (
    <section
      id="boka"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-bg"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 aos-init">
          <p className="font-sans text-xs tracking-[0.3em] text-gold uppercase mb-4">
            Kom igång
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-text-primary mb-4">
            Boka session
          </h2>
          <p className="font-sans text-base text-text-muted leading-relaxed">
            Fyll i formuläret så återkommer vi med bekräftelse, pris och nästa
            steg.
          </p>
        </div>

        {/* Form or success state */}
        <div className="aos-init bg-surface border border-border rounded-lg p-8 md:p-10">
          {submitted ? (
            /* Success state */
            <div className="flex flex-col items-center text-center py-8 gap-6">
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#c9a84c"
                  strokeWidth={2}
                  className="w-8 h-8"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-text-primary mb-3">
                  Tack!
                </h3>
                <p className="font-sans text-base text-text-muted leading-relaxed">
                  Vi återkommer inom 24 timmar.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-6"
            >
              {/* Session type */}
              <div>
                <label
                  htmlFor="sessionType"
                  className="block font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-2"
                >
                  Typ av session
                </label>
                <select
                  id="sessionType"
                  {...register('sessionType', { required: 'Välj en sessionstyp' })}
                  className={`${inputClass} ${errors.sessionType ? errorClass : ''} appearance-none cursor-pointer`}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Välj sessionstyp...
                  </option>
                  {sessionTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.sessionType && (
                  <p className="mt-1.5 font-sans text-xs text-red-400">
                    {errors.sessionType.message}
                  </p>
                )}
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-2"
                >
                  Namn <span className="text-gold">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Ditt namn"
                  {...register('name', { required: 'Namn krävs' })}
                  className={`${inputClass} ${errors.name ? errorClass : ''}`}
                />
                {errors.name && (
                  <p className="mt-1.5 font-sans text-xs text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-2"
                >
                  E-post <span className="text-gold">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="din@email.com"
                  {...register('email', {
                    required: 'E-post krävs',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Ogiltig e-postadress',
                    },
                  })}
                  className={`${inputClass} ${errors.email ? errorClass : ''}`}
                />
                {errors.email && (
                  <p className="mt-1.5 font-sans text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone (optional) */}
              <div>
                <label
                  htmlFor="phone"
                  className="block font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-2"
                >
                  Telefon{' '}
                  <span className="text-text-muted font-normal normal-case tracking-normal">
                    (valfritt)
                  </span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+46 70 000 00 00"
                  {...register('phone')}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block font-sans text-xs font-semibold text-text-primary uppercase tracking-widest mb-2"
                >
                  Berätta om ditt projekt
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Berätta kort om låten, ditt mål och eventuell tidsplan..."
                  {...register('message')}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold text-bg font-sans font-bold text-sm tracking-wide py-4 rounded hover:bg-gold-hover gold-glow transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Skickar...' : 'Skicka förfrågan'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

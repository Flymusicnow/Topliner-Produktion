import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Topliner Production — Professionell Musikproduktion',
  description:
    'Professionell studio för artister, labels och företag — inspelning, produktion, mixing, mastering & soundtracks.',
  keywords: [
    'musikproduktion',
    'studio',
    'inspelning',
    'mixing',
    'mastering',
    'soundtracks',
    'jinglar',
    'topliner',
  ],
  openGraph: {
    title: 'Topliner Production — Professionell Musikproduktion',
    description:
      'Professionell studio för artister, labels och företag — inspelning, produktion, mixing, mastering & soundtracks.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-text-primary font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

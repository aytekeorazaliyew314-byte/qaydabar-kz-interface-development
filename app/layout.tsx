import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'QaydaBar — Ақтау мен Маңғыстау дүкендері мен тауарлар каталогы',
  description: 'QaydaBar (Қайдабар) — Ақтау мен Маңғыстаудағы дүкендер, супермаркеттер, нақты бағалар мен тауарларды 0% комиссиямен іздеу платформасы.',
  keywords: ['qaydabar', 'QaydaBar', 'Qaydabar', 'қайдабар', 'кайдабар', 'qaydabar aktau', 'Ақтау дүкендері', 'Маңғыстау тауарлары', 'Ақтау супермаркеттері'],
  applicationName: 'QaydaBar',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: 'QaydaBar — Ақтау мен Маңғыстау дүкендері мен тауарлары',
    description: 'Ақтау мен Маңғыстау дүкендеріндегі тауарларды, бағаларды және нақты мекенжайларды бір жерден табыңыз.',
    siteName: 'QaydaBar',
    locale: 'kk_KZ',
    type: 'website',
  },
  generator: 'v0.app',
  verification: {
    google: 'tPJKA6KRw8pCGML_0ExehQUgO3_O2esJAvbcEBqw2aI',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'QaydaBar',
    alternateName: ['qaydabar', 'Qaydabar', 'Қайдабар', 'Кайдабар'],
    description: 'Ақтау мен Маңғыстау дүкендері мен тауарларын іздеу платформасы',
    inLanguage: ['kk', 'ru', 'en'],
  }

  return (
    <html lang="kk">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

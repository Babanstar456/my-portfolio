import type { Metadata, Viewport } from 'next'
import { Big_Shoulders, Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const shoulders = Big_Shoulders({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--font-shoulders', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://tathagatasengupta.in'),
  title: 'Tathagata Sengupta — The Series',
  description:
    'Tathagata Sengupta — Full-Stack Developer & Founder in Kolkata. SIH 2025 Grand Finalist. React, Node.js, AI/ML and IoT. A cinematic, streaming-inspired portfolio.',
  keywords: ['Full-Stack Developer', 'React.js', 'Node.js', 'SIH 2025', 'Portfolio', 'Tathagata Sengupta', 'Kolkata'],
  openGraph: {
    title: 'Tathagata Sengupta — The Series',
    description: 'Full-Stack • AI/ML • IoT • Founder. Every project is an Original.',
    images: ['/portrait1.jpg'],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#05070a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${shoulders.variable} ${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

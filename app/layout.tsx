import type { Metadata } from 'next'
import { Outfit, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import '@/styles/animations.css'
import SmoothScroller from './components/SmoothScroller'
import Navigation from './components/Navigation'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const ibmPlexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-ibm-plex-mono' })
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-domain.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Bikash Bashyal | Sales Operations & Growth Partner',
  description: 'Portfolio of Bikash Bashyal - Sales Operations and Growth professional leveraging AI and automation for pipeline, reporting, and business execution.',
  keywords: ['Sales Operations', 'Growth Partner', 'Business Operations', 'AI Automation', 'CRM', 'Nepal', 'Bikash Bashyal'],
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Bikash Bashyal' }],
  creator: 'Bikash Bashyal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Bikash Bashyal | Sales Operations & Growth Partner',
    description: 'Sales Operations and Growth profile using AI and automation to improve business execution.',
    siteName: 'Bikash Bashyal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bikash Bashyal | Sales Operations & Growth Partner',
    description: 'Sales Operations and Growth profile using AI and automation to improve business execution.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable} ${ibmPlexMono.variable}`}>
      <body className="bg-dark text-white font-sans overflow-x-hidden antialiased">
        <SmoothScroller />
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  )
}

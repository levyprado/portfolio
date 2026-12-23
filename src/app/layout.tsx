import Footer from '@/components/layout/footer'
import { BASE_URL } from '@/lib/constants'
import type { Metadata } from 'next'
import { Inter_Tight, Ovo } from 'next/font/google'
import './globals.css'

const inter = Inter_Tight({
  variable: '--font-inter',
  subsets: ['latin'],
})

const ovo = Ovo({
  variable: '--font-ovo',
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Levy Prado — Full-Stack AI Engineer',
    template: '%s | Levy Prado',
  },
  description:
    'Full-stack AI engineer building production web apps, AI agents, and automation with TypeScript, React, Node.js, and Python.',
  keywords: [
    'full-stack AI engineer',
    'AI automation engineer',
    'agentic development',
    'Claude Code',
    'full-stack developer',
    'React developer',
    'Next.js developer',
    'TypeScript',
    'Node.js',
    'Brazilian developer',
    'remote developer',
    'portfolio',
  ],
  authors: [{ name: 'Levy Prado', url: BASE_URL }],
  creator: 'Levy Prado',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Levy Prado',
    title: 'Levy Prado — Full-Stack AI Engineer',
    description:
      'Full-stack AI engineer building production web apps, AI agents, and automation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Levy Prado — Full-Stack AI Engineer',
    description:
      'Full-stack AI engineer building production web apps, AI agents, and automation.',
    creator: '@levypradoo',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'manifest',
        url: '/site.webmanifest',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${inter.variable} ${ovo.variable} flex min-h-dvh flex-col antialiased`}
      >
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Levy Prado',
              url: 'https://levyprado.dev',
              jobTitle: 'Full-Stack AI Engineer',
              sameAs: [
                'https://github.com/levyprado',
                'https://www.linkedin.com/in/levy-prado/',
              ],
              knowsAbout: [
                'TypeScript',
                'React',
                'Next.js',
                'Node.js',
                'PostgreSQL',
                'AI Agents',
                'Workflow Automation',
                'Full-Stack Development',
              ],
            }),
          }}
        />
        {children}
        <Footer />
      </body>
    </html>
  )
}

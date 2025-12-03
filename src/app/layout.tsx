import Footer from '@/components/layout/footer'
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
  title: 'Levy Prado',
  description: 'Full-Stack developer',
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
        {children}
        <Footer />
      </body>
    </html>
  )
}

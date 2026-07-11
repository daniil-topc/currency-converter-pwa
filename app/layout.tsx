import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { PwaRegister } from '@/components/pwa-register'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

// Metadata paths are not automatically prefixed with basePath, so add it manually
const basePath = process.env.GITHUB_PAGES === 'true' ? '/currency-converter-pwa' : ''

export const metadata: Metadata = {
  title: 'Kurs — Конвертер валют',
  description: 'Быстрый конвертер валют с актуальными курсами. Работает офлайн.',
  generator: 'v0.app',
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Kurs',
  },
  icons: {
    icon: [{ url: `${basePath}/icons/icon-192.png`, type: 'image/png' }],
    apple: `${basePath}/icons/icon-192.png`,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        <PwaRegister />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

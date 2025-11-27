import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VibeCheck Eats - 今天吃什么？',
  description: '用 Vibe 决定今天吃什么。告别选择困难，让氛围带你找到完美的一餐。',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'VibeCheck Eats',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0f',
}

import PWAInstall from '@/components/PWAInstall'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="noise-overlay" />
        <div className="min-h-screen bg-vibe-mesh bg-surface-dark">
          {children}
        </div>
        <PWAInstall />
      </body>
    </html>
  )
}

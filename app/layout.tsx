import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { MotionProvider } from '@/components/motion-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abhishek H.S — Python Backend, APIs & AI/ML Portfolio',
  description:
    'Portfolio of Abhishek H.S, a final-year BCA student (Class of 2027) focused on Python Backend, FastAPI, REST APIs, SQL/SQLite, Data Analytics, and AI/ML.',
  generator: 'v0.app',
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
  colorScheme: 'dark',
  themeColor: '#09090b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-[#09090b] ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="relative min-h-screen bg-[#09090b] font-sans text-foreground antialiased selection:bg-emerald-500/30 selection:text-white">
        <MotionProvider>
          <div className="relative z-10">{children}</div>
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

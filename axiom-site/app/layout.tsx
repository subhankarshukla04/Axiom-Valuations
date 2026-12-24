import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { DESCRIPTION, OG_DESCRIPTION, OG_TITLE, SITE_URL, TITLE } from './_lib/site'

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: OG_TITLE, description: OG_DESCRIPTION, type: 'website', siteName: 'Axiom' },
  twitter: { card: 'summary_large_image', title: OG_TITLE, description: OG_DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#0A0E14' }

const THEME_INIT = `try{var t=localStorage.getItem('axiom-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-surface focus:text-ink focus:px-3 focus:py-2">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}

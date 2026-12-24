import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'
import { APP_URL, GH_URL, PORTFOLIO_URL } from '../_lib/site'

const NAV = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Evolution', href: '/#evolution' },
  { label: 'Archetypes', href: '/archetypes' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Axiom home">
          <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono font-semibold text-on-accent">A</span>
          <span className="font-mono text-sm font-medium tracking-[0.2em]">AXIOM</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-3 text-sm text-muted sm:gap-6">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-ink max-sm:[&:nth-child(-n+2)]:hidden">
              {n.label}
            </Link>
          ))}
          <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink max-sm:hidden">GitHub</a>
          <a href={APP_URL} className="btn-primary whitespace-nowrap !px-3 !py-1.5">Open demo</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="wrap grid gap-6 py-10 text-sm text-muted sm:grid-cols-2">
        <div className="space-y-2">
          <p className="font-medium text-ink">Educational project. Not investment advice.</p>
          <p className="font-mono text-xs">Data: Yahoo Finance.</p>
        </div>
        <ul className="space-y-2 sm:text-right">
          <li><a href={GH_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-accent">Earlier version on GitHub</a></li>
          <li>
            Built by{' '}
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors hover:text-accent">Subhankar Shukla</a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

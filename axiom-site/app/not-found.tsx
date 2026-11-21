import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader, SiteFooter } from './_components/SiteChrome'

export const metadata: Metadata = { title: 'Page not found | Axiom' }

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap py-24">
        <p className="eyebrow mb-4"><span aria-hidden className="eyebrow-rule" />404</p>
        <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">This page does not exist.</h1>
        <p className="mt-4 max-w-prose text-muted">The link may be old. Axiom has two pages: the overview and the archetypes.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="btn-primary">Back to overview</Link>
          <Link href="/archetypes" className="btn-ghost">Archetypes</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

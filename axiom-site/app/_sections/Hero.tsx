import { APP_URL } from '../_lib/site'
import { Media } from '../_components/Media'
import { SpreadsheetDcf } from '../_components/SpreadsheetDcf'

const STATS = [
  ['10 yr', 'DCF horizon'],
  ['12', 'sample companies'],
  ['271', 'tickers replayed'],
  ['11,418', 'company-months tested'],
]

export function Hero() {
  return (
    <section className="wrap pt-12 pb-8 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div>
          <p className="eyebrow mb-5">
            <span aria-hidden className="eyebrow-rule" />
            Open-source valuation
          </p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
            Value any US stock. <span className="text-accent">See every assumption.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Axiom estimates what a US stock is worth from its future cash flows (a DCF), and shows every input. The DCF is built from company filings, not analyst targets. Price multiples (EV/EBITDA and P/E) sit beside it for context.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">Pick one of 12 sample companies, or type any ticker. Free, read-only, no sign-up.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={APP_URL} className="btn-primary">Open the live demo</a>
            <a href="#how-it-works" className="btn-ghost">How it works</a>
          </div>
          <p className="mt-4 text-sm text-muted">Data from Yahoo Finance. US stocks only. Educational project, not investment advice.</p>
        </div>
        <SpreadsheetDcf />
      </div>

      <dl className="mt-14 grid grid-cols-2 divide-x divide-line border border-line bg-surface lg:grid-cols-4">
        {STATS.map(([v, l], i) => (
          <div key={l} className={`px-4 py-4 ${i > 1 ? 'max-lg:border-t max-lg:border-line' : ''}`}>
            <dd className="num text-2xl font-medium text-ink">{v}</dd>
            <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{l}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

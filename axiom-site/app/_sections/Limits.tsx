import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'
import { Pill } from '../_components/Pill'

const ITEMS: [string, React.ReactNode][] = [
  ['The DCF reads low.', 'Across the 2023-26 replay, the median DCF value sat 45% below the market price (35% before the v6 fixes, which made the terminal value pay for its growth). At a 4.9% Treasury yield, a 10-year consensus DCF cannot reach the price of most large companies. Read the gap through the implied growth on each DCF page, not as a list of stocks to sell.'],
  ['The DCF is a valuation, not a forecast.', 'Inside a peer group, DCF upside alone has not predicted returns in the replay.'],
  ['Analyst targets are the exception.', 'The DCF does not use analyst price targets. Crypto-linked companies, companies that report in another currency and some loss-making ones cannot be valued that way, so they are set from the mean analyst target with a 12-15% haircut. Analyst revenue estimates feed the first two forecast years. One guardrail applies: a DCF more than 2.5× the market price is capped at 2×.'],
  ['US stocks only.', 'Companies that report in another currency are flagged, because their value is not comparable to a US dollar price.'],
  ['Yahoo Finance data.', 'It is free, can be stale, and is sometimes restated after the fact. When Yahoo fails, the app says so.'],
  ['Not every company gets a DCF.', 'Banks, REITs, insurers and loss-making growth companies use sector methods instead: P/E, P/FFO and EV/revenue.'],
  ['The demo is read-only.', 'Tickers you type in are valued but not saved. Only the 12 samples have full detail pages.'],
  ['No buy or sell calls.', <>The ranking, where shown, carries an <Pill>unproven</Pill> label.</>],
]

export function Limits() {
  return (
    <section id="limits" className="wrap pt-24" aria-labelledby="limits-h">
      <Reveal>
        <SectionHead n="04" label="Limits" id="limits-h" title="What it doesn't do" />
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {ITEMS.map(([t, b]) => (
            <li key={t} className="grid gap-1 px-5 py-4 transition-colors hover:bg-surface2 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <span className="font-semibold">{t}</span>
              <span className="leading-relaxed text-muted">{b}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

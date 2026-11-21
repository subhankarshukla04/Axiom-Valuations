import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'
import { Pill } from '../_components/Pill'

const ITEMS: [string, React.ReactNode][] = [
  ['The DCF reads low.', 'Across the replay, the median DCF value sat 35% below the market price. 58% of valuations were more than 50% away from the price. The replay uses trailing revenue growth, which is part of why. Treat the gap as a known tilt in the model, not as a list of stocks to buy.'],
  ['The DCF is a valuation, not a forecast.', 'Inside a peer group, DCF upside alone has not predicted returns in the replay.'],
  ['No analyst targets.', 'Axiom does not use analyst price targets. One guardrail applies: a DCF more than 2.5× the market price is capped at 2×, which is why one sample shows exactly +100%.'],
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

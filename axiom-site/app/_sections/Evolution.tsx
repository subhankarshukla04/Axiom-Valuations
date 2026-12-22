import { GH_URL } from '../_lib/site'
import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'
import { Pill } from '../_components/Pill'
import { IcTable } from '../_components/IcTable'

const BROKE = [
  ['A working-capital sign bug.', 'The sign was inverted, and one year’s swing was carried into terminal value forever. On Coca-Cola it created phantom free cash flow worth 15% of revenue.'],
  ['A wrong momentum formula.', 'The code computed one ratio and the label said another. It was also not measured against the sector.'],
  ['26% of companies never got a score.', 'Sub-sectors with fewer than 5 names were skipped. Coverage was 73.8%. It is now 100%.'],
  ['A hidden analyst anchor.', 'A dormant WACC model learned the discount rate that makes the DCF match the analyst target. It was switched off only because its file was never committed.'],
  ['An ML layer trained with look-ahead.', 'Its training labels came from months inside the training window, so it was learning from prices it should not have seen. Its reported error figure meant nothing. Replayed, it ranked stocks no better than chance.'],
  ['Fresh installs were broken.', 'A database migration ran before the table existed, so every import failed. The pinned Yahoo Finance library also no longer worked.'],
]
const CHANGED = [
  'Working capital is now the 3-year median, capped at 1% of revenue either way, and fades to zero by year 10, so it never enters terminal value.',
  'The ML layer, the monitor and the WACC model are deleted.',
  'One factor model now runs both the live app and the backtest. Value uses DCF upside built from company filings, not analyst targets, plus earnings yield. Momentum is the 12-1 month return against the sector fund. Quality is gross profit over assets. Factors are scored against peers and weighted equally.',
]
const READ: [React.ReactNode, string][] = [
  [<>The ranking is labelled <Pill>unproven</Pill>.</>, 'It stays that way until 24 months of live data, counted from the date v5 was frozen, and until the 1-month t-stat reaches 2.'],
  ['The 1-month result is not statistically reliable.', 'Its t-stat is 0.9. A t-stat under 2 is within what luck produces.'],
  ['I designed v5 after seeing this data.', 'So the v5 column is not a clean out-of-sample test. The as-built column is, and it shows no edge.'],
  ['Most of the 6-month number is momentum.', 'The DCF upside alone did not predict returns: its IC was -0.012, -0.019 and -0.028 at 1, 3 and 6 months.'],
  ['Known biases:', 'the stock list is today’s list, so companies that failed are missing; sector tags are a 2026 snapshot; early-2023 data is thin.'],
]

const V6: [string, string][] = [
  ['The cost of equity was about 1.4 points too high.', 'The equity risk premium was 5.25%, labelled Damodaran 2024. His implied premium was 4.60% then and 4.41% on 1 Nov 2026. It now reads his monthly series.'],
  ['Betas were noise, plus a bolted-on penalty.', 'Regression betas put Coca-Cola and AT&T at 0.31, and telecoms got +1.5% on WACC. Now: Damodaran industry betas relevered at each company’s debt, no penalty.'],
  ['Every company borrowed at the risk-free rate + 1%.', 'The importer never saved interest expense, so the credit-rating spread never ran.'],
  ['Terminal value got growth for free.', 'It grew year-10 cash flow forever at the effective tax rate (1.4% for Palantir). Now growth has to be paid for with reinvestment at the industry return on capital, taxed at 24%.'],
  ['Inputs were wrong.', 'Exxon’s debt was stored as zero. A legacy layer overwrote next-year consensus growth. Palantir, Uber and Airbnb were valued on a revenue-multiple shortcut though they are profitable. Apple was tagged as cloud software.'],
  ['Four copies of the maths disagreed.', 'The headline, the scenarios, the sensitivity grid and the browser model each had their own DCF, and the grid was never centred on the model’s own WACC.'],
]

function Stage({ date, tag, title, last, children }: { date: string; tag: string; title: string; last?: boolean; children: React.ReactNode }) {
  return (
    <li className="relative border-l border-line pb-14 pl-7 last:border-transparent last:pb-0 sm:pl-10">
      <span
        aria-hidden
        className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent ${last ? 'bg-accent' : 'bg-bg'}`}
      />
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
        <span className="text-accent">{date}</span>
        <span className="rounded border border-line bg-surface px-1.5 py-0.5 text-muted">{tag}</span>
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
      <div className="mt-3 max-w-3xl space-y-4 leading-relaxed text-muted">{children}</div>
    </li>
  )
}

export function Evolution() {
  return (
    <section id="evolution" className="wrap pt-24" aria-labelledby="evo-h">
      <Reveal>
      <SectionHead n="03" label="Evolution" id="evo-h" title="How Axiom evolved" intro="Four versions. Each one started with something I found wrong in the last." />

      <ol>
        <Stage date="Nov 2025" tag="v1" title="v1: a blended number">
          <p>The first version ran a DCF, blended it with EV/EBITDA and P/E, then multiplied the result by a machine-learning &ldquo;correction factor&rdquo;. It labelled the output &ldquo;DCF Fair Value&rdquo;.</p>
          <p>On one stock the headline read $531 while the underlying DCF was $380. The sensitivity table in the same app agreed with $380 and contradicted the headline.</p>
        </Stage>
        <Stage date="May 2026" tag="pivot" title="The honest-DCF pivot">
          <p>I stripped the headline back to one formula: present value of 10 years of free cash flow, plus present value of terminal value, plus cash, minus debt, divided by shares. Multiples moved beside it as context.</p>
          <p>I deleted the ML correction layer, the dormant WACC model that was fitted to analyst targets, and a backtest that hardcoded a 9.5% discount rate for every company. The final price is 100% DCF; multiples are shown beside it, not blended in.</p>
          <p>The ML work was rebuilt as a ranking model with three factors: value, momentum and quality. Each factor is scored against peers in the same sub-sector, and the ranking is judged by Information Coefficient (IC), not by price error. The rule I set: do not show the ranking until it passes a t-stat of 2 over 24 months of out-of-sample data.</p>
        </Stage>
        <Stage date="Nov 2026" tag="v5" title="v5: replay it against the market, then fix what broke">
          <p>I ran the model month by month from Apr 2023 to Oct 2026, using only data that was public at each date. That is 43 month-starts, 271 tickers and 11,418 company-months, run through the real DCF engine.</p>
          <h4 className="pt-3 font-mono text-xs font-medium uppercase tracking-wider text-ink">What broke</h4>
          <ul className="space-y-3 rounded-md border border-line bg-surface p-4">
            {BROKE.map(([t, b], i) => (<li key={String(i)}><span className="font-semibold text-ink">{t} </span>{b}</li>))}
          </ul>
          <h4 className="pt-3 font-mono text-xs font-medium uppercase tracking-wider text-ink">What changed</h4>
          <ul className="list-disc space-y-3 pl-5">{CHANGED.map((c) => <li key={c}>{c}</li>)}</ul>
          <h4 className="pt-3 font-mono text-xs font-medium uppercase tracking-wider text-ink">The test result</h4>
          <p>Information Coefficient (IC) in one line: each month, rank the stocks by Axiom&apos;s score, rank them again by what they returned against their sector, and measure how well the two lists match. +1 is a perfect match, 0 is no relationship, and -1 is the reverse.</p>
          <IcTable />
          <p className="pt-2 font-semibold text-ink">Read this before you trust it.</p>
          <ul className="space-y-3">
            {READ.map(([t, b], i) => (<li key={String(i)}><span className="font-semibold text-ink">{t} </span>{b}</li>))}
          </ul>
          <p>
            <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-ink">
              Full numbers and every review objection are in the repo.
            </a>
          </p>
        </Stage>
        <Stage date="Nov 2026" tag="v6" last title="v6: read it like a bank reviewer would">
          <p>The ranking was fixed, but the headline numbers still looked wrong. 10 of the 12 samples sat more than 10% below their price and AT&amp;T showed +100%. So I went through the valuation the way a reviewer at a bank would, and found the causes in the plumbing, not the stocks.</p>
          <ul className="space-y-3 rounded-md border border-line bg-surface p-4">
            {V6.map(([t, b], i) => (<li key={String(i)}><span className="font-semibold text-ink">{t} </span>{b}</li>))}
          </ul>
          <p>All of it now runs through one DCF function, and the browser version is tested against it. Every constant names its source. I committed the model before re-running the replay, so I couldn&apos;t tune it afterwards.</p>
          <p className="font-semibold text-ink">The honest result: the model got more conservative, not less.</p>
          <p>The median DCF gap in the replay went from -35% to -45%. The old terminal value let growth come for free; making growth pay for its reinvestment cost more than the lower discount rate gave back. The factor ranking is unchanged in kind (IC +0.012, +0.021, +0.040 at 1, 3, 6 months) and still labelled <Pill>unproven</Pill>, with its clock restarted at the v6 freeze. I also designed v6 after seeing the gap, so treat the replay as descriptive.</p>
          <p>One outlier I left alone: AT&amp;T still reads about +108%. The model takes its inputs as reported, and two of them flatter AT&amp;T&apos;s cash flow: a 13.4% effective tax rate, and capex as Yahoo reports it, which leaves out spectrum purchases. Fixing that for one company after seeing the result would be tuning, so the page shows the price-implied growth next to it instead.</p>
          <p>What changed on the page is how to read the disagreement. Each DCF now shows the revenue growth the price implies. Costco at $1,102 needs about 50% next year against 9% consensus. That is the market paying for durability beyond any 10-year plan, and it&apos;s a better thing to show than a sell call.</p>
        </Stage>
      </ol>
      </Reveal>
    </section>
  )
}

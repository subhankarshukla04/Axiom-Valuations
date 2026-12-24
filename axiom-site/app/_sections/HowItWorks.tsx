import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'
import { FootballField } from '../_components/FootballField'

const STEPS = [
  { n: '01', t: 'Pick a company.', b: 'Open one of the 12 samples, or type a US ticker. Axiom pulls financials from Yahoo Finance.' },
  {
    n: '02',
    t: 'Axiom runs the model.',
    b: 'It projects 10 years of free cash flow from consensus growth, discounts them at a WACC built from Damodaran industry betas and his monthly implied equity risk premium, adds a terminal value that charges reinvestment for growth, then adds cash, subtracts debt and divides by shares. EV/EBITDA and P/E are computed too, and shown next to the DCF. The final price is 100% DCF; multiples are shown beside it, not blended in.',
  },
  {
    n: '03',
    t: 'Read the range, not just the number.',
    b: 'Each company gets a bear, base and bull value, sensitivity tables, a buyout (LBO) check, and an Excel export. Change an input and the headline and the tables move together, because they run the same formula.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="wrap pt-24" aria-labelledby="how-h">
      <Reveal>
        <SectionHead n="01" label="How it works" id="how-h" title="Three steps, one formula." />
        <ol className="grid gap-4 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="card p-5">
              <span className="num text-sm text-accent">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          One formula applies to companies a DCF fits. Banks, REITs, insurers and loss-making growth companies use sector methods instead (P/E, P/FFO, EV/revenue). Tickers you type in return a result card. The 12 samples have full detail pages.
        </p>

        <div className="card mt-10 grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Step 03, in numbers</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">A range, set against the price.</h3>
            <p className="mt-3 leading-relaxed text-muted">
              DCF value per share for three of the 12 samples, as of 23 Nov 2026. Bear moves the discount rate up 1 point, terminal growth down 1 point and first-year growth down 25%. Bull is the reverse.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Apple&apos;s price sits above even its bull case: it needs about 38% revenue growth next year to hold up, against 10% consensus. Nvidia sits at the bottom of its range, because the market doesn&apos;t believe consensus. Each DCF page shows that implied growth.
            </p>
          </div>
          <FootballField />
        </div>
      </Reveal>
    </section>
  )
}

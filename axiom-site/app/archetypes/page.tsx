import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'
import { SiteHeader, SiteFooter } from '../_components/SiteChrome'
import { APP_URL, GH_URL } from '../_lib/site'
import { SUBSECTORS, tagLabel, TAG_COUNT, TICKER_COUNT, DEFAULT_G, G_MIN, G_MAX } from '../_lib/subsectors'

export const metadata: Metadata = {
  title: 'Archetypes: how Axiom sorts companies | Axiom',
  description: `Axiom tags ${TICKER_COUNT} US tickers into ${TAG_COUNT} sub-sectors before any math runs. Each tag has its own terminal growth rate, from ${G_MIN.toFixed(1)}% to ${G_MAX.toFixed(1)}%.`,
}


const CALLS = [
  {
    who: 'A bank',
    tags: 'commercial_bank, invest_bank',
    looks: 'a steady compounder with a fat margin and a dividend. Every screen wants to DCF it.',
    routes: 'Priced on earnings (P/E), not a DCF.',
    because:
      'Deposits are not debt, loans are not capex, and free cash flow has no clean meaning when the balance sheet is the business. A DCF on a bank gives a confident, wrong number. Banks are priced on P/E instead, because Axiom does not store book value.',
  },
  {
    who: 'Intel',
    tags: 'IDM_semi vs mature_semi',
    looks: 'a broken mature chip company. Value it on what it earns today and it screens as nearly worthless.',
    routes: 'Tagged IDM_semi, not mature_semi.',
    because:
      'Intel makes its own chips, as STMicroelectronics does, so it sits with the other integrated manufacturers and not with Qualcomm, Texas Instruments or Analog Devices. The tag sets its terminal growth and its peer multiples.',
  },
  {
    who: 'Tesla and Ford',
    tags: 'story_auto vs auto_legacy',
    looks: 'two car makers. One tag would be simpler.',
    routes: 'Tesla is story_auto. Ford, GM, Toyota and Honda are auto_legacy.',
    because:
      'A car maker valued on a legacy auto basis gets a legacy auto growth rate. Splitting the group lets the terminal rate and multiples differ. It is also a judgment call, and a different call would change the answer.',
  },
]

export default function ArchetypesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="wrap pt-12 pb-4 sm:pt-20">
          <p className="eyebrow mb-5"><span aria-hidden className="eyebrow-rule" />Archetypes</p>
          <h1 className="max-w-3xl text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl">Different businesses get different math.</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted">
            Before Axiom discounts a single cash flow, it decides what kind of company it is looking at. A bank gets price-to-earnings. A REIT gets price-to-FFO.
            Utilities get a dividend model. The sorting is the part most tools skip, and the part where one wrong call changes the answer most.
          </p>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-line border border-line bg-surface">
            <div className="px-4 py-4"><dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Tickers tagged</dt><dd className="num mt-1 text-2xl font-medium">{TICKER_COUNT}</dd></div>
            <div className="px-4 py-4"><dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Sub-sector tags</dt><dd className="num mt-1 text-2xl font-medium">{TAG_COUNT}</dd></div>
            <div className="px-4 py-4"><dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Terminal growth</dt><dd className="num mt-1 whitespace-nowrap text-lg font-medium sm:text-2xl">{G_MIN.toFixed(1)}&ndash;{G_MAX.toFixed(1)}%</dd></div>
          </dl>
        </section>

        <section className="wrap pt-24" aria-labelledby="calls-h">
          <Reveal>
          <SectionHead n="01" label="Boundary calls" id="calls-h" title="Where the classification actually matters." intro="Two tags are often plausible, and the router has to pick one. Three examples." />
          <div className="grid gap-4">
            {CALLS.map((c) => (
              <article key={c.who} className="card grid gap-3 p-5 lg:grid-cols-[14rem_1fr] lg:gap-8">
                <div>
                  <h3 className="text-lg font-semibold">{c.who}</h3>
                  <p className="num mt-1 text-xs text-accent">{c.tags}</p>
                </div>
                <div className="space-y-2 leading-relaxed">
                  <p className="text-muted"><span className="font-semibold text-ink">Looks like </span>{c.looks}</p>
                  <p><span className="font-semibold">Routes to: </span>{c.routes}</p>
                  <p className="text-muted">{c.because}</p>
                </div>
              </article>
            ))}
          </div>
          </Reveal>
        </section>

        <section className="wrap pt-24" aria-labelledby="table-h">
          <Reveal>
          <SectionHead n="02" label={`All ${TAG_COUNT} tags`} id="table-h" title="Terminal growth by sub-sector" />
          <p className="-mt-6 mb-6 max-w-prose leading-relaxed text-muted">
            Rates come from the app&apos;s terminal growth config. Any tag without a rate falls back to {DEFAULT_G.toFixed(1)}%. The DCF then caps the rate at the lower
            of 3% and the discount rate minus 1 point, so these are inputs, not always what is used.
          </p>
          <div className="overflow-x-auto rounded-lg border border-line bg-surface">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <caption className="sr-only">Terminal growth rate, ticker count and example tickers for each of {TAG_COUNT} sub-sector tags</caption>
              <thead>
                <tr className="border-b border-line bg-surface2 text-left font-mono text-xs uppercase tracking-wider text-muted">
                  <th scope="col" className="px-3 py-2 font-normal">Sub-sector</th>
                  <th scope="col" className="px-3 py-2 text-right font-normal">Long-run growth</th>
                  <th scope="col" className="px-3 py-2 text-right font-normal">Tickers</th>
                  <th scope="col" className="px-3 py-2 font-normal">Examples</th>
                </tr>
              </thead>
              <tbody>
                {SUBSECTORS.map((s) => (
                  <tr key={s.tag} className="border-b border-line transition-colors last:border-0 hover:bg-surface2">
                    <th scope="row" className="px-3 py-2 text-left font-normal">{tagLabel(s.tag)}</th>
                    <td className="num px-3 py-2 text-right">{s.g.toFixed(1)}%</td>
                    <td className="num px-3 py-2 text-right">{s.n}</td>
                    <td className="num px-3 py-2 text-muted">{s.ex.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Reveal>
        </section>

        <section className="wrap pt-16">
          <div className="flex flex-wrap gap-3">
            <a href={APP_URL} className="btn-primary">Open the live demo</a>
            <a href={GH_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">An earlier version in code</a>
            <Link href="/" className="btn-ghost">Back to overview</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

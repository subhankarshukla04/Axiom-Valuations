import { Media } from '../_components/Media'
import { Reveal } from '../_components/Reveal'
import { SectionHead } from '../_components/SectionHead'

const CLIPS = [
  { name: 'portfolio', t: 'Portfolio overview', b: 'The 12 sample companies, already valued. Click any row to open its detail page.', alt: 'Screen recording of the portfolio overview listing 12 valued sample companies.' },
  { name: 'dcf', t: 'DCF detail page', b: 'Ten years of projected free cash flow, the discount rate, terminal value, and the step from enterprise value to a per-share number. EV/EBITDA and P/E sit beside it as labelled context.', alt: 'Screen recording of a DCF detail page showing projected free cash flow, discount rate, terminal value and per-share value.' },
  { name: 'sensitivity', t: 'Sensitivity and bear/base/bull', b: 'Bear and bull move the discount rate by 1 percentage point, terminal growth by 1 percentage point, and first-year growth by 25%. The sensitivity table uses the same formula as the headline.', alt: 'Screen recording of the sensitivity table and the bear, base and bull value range.' },
  { name: 'add-ticker', t: 'Adding a ticker', b: 'Type a US ticker and get a result card. If Yahoo Finance is unavailable, the app says so and points you to a sample company.', alt: 'Screen recording of typing a US ticker and receiving a result card.' },
]

export function SeeIt() {
  return (
    <section id="see-it" className="wrap pt-24" aria-labelledby="see-h">
      <SectionHead n="02" label="See it" id="see-h" title="The real app, recorded." intro="No mock-ups. These clips are screen recordings of the demo you can open." />
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
        {CLIPS.map((c) => (
          <Reveal key={c.name}>
            <figure>
              <Media name={c.name} alt={c.alt} />
              <figcaption className="mt-4 leading-relaxed">
                <span className="font-semibold">{c.t}. </span>
                <span className="text-muted">{c.b}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

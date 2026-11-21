const DATA = [
  { t: 'AAPL', bear: 113.49, base: 152.83, bull: 222.24, price: 342.56 },
  { t: 'XOM', bear: 109.16, base: 140.84, bull: 202.61, price: 159.99 },
  { t: 'NVDA', bear: 65.04, base: 117.51, bull: 217.72, price: 125.53 },
]
const X0 = 52
const W = 292
const MAX = 360
const x = (v: number) => X0 + (v / MAX) * W
const ROW = 62
const money = (v: number) => `$${v.toFixed(0)}`

export function FootballField() {
  const h = DATA.length * ROW + 26
  return (
    <figure>
      <svg viewBox={`0 0 360 ${h}`} role="img" aria-labelledby="ff-t ff-d" className="h-auto w-full max-w-[560px] font-mono">
        <title id="ff-t">Bear, base and bull DCF value per share against the current price</title>
        <desc id="ff-d">
          {DATA.map((d) => `${d.t}: bear ${money(d.bear)}, base ${money(d.base)}, bull ${money(d.bull)}, price ${money(d.price)}.`).join(' ')}
        </desc>
        {[0, 100, 200, 300].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={4} y2={DATA.length * ROW} className="stroke-line" strokeWidth={1} />
            <text x={x(g)} y={h - 6} textAnchor="middle" className="fill-muted" fontSize={9}>{`$${g}`}</text>
          </g>
        ))}
        {DATA.map((d, i) => {
          const y = i * ROW
          const px = x(d.price)
          return (
            <g key={d.t}>
              <text x={0} y={y + 38} className="fill-ink" fontSize={11} fontWeight={500}>{d.t}</text>
              <rect x={x(d.bear)} y={y + 28} width={x(d.bull) - x(d.bear)} height={12} rx={2} className="fill-accent" opacity={0.28} />
              <rect x={x(d.bear)} y={y + 28} width={x(d.bull) - x(d.bear)} height={12} rx={2} className="fill-none stroke-accent" strokeWidth={1} />
              <line x1={x(d.base)} x2={x(d.base)} y1={y + 25} y2={y + 43} className="stroke-ink" strokeWidth={2} />
              <path d={`M${px} ${y + 24} l-4 -7 h8 z`} className="fill-amber" />
              <line x1={px} x2={px} y1={y + 24} y2={y + 44} className="stroke-amber" strokeWidth={1} strokeDasharray="2 2" />
              <text x={Math.min(px, 358)} y={y + 12} textAnchor={px > 290 ? 'end' : 'middle'} className="fill-amber-ink" fontSize={9.5}>
                {`Price $${d.price.toFixed(2)}`}
              </text>
              <text x={x(d.bear)} y={y + 55} textAnchor="middle" className="fill-muted" fontSize={9.5}>{money(d.bear)}</text>
              <text x={x(d.base)} y={y + 55} textAnchor="middle" className="fill-ink" fontSize={9.5}>{money(d.base)}</text>
              <text x={x(d.bull)} y={y + 55} textAnchor="middle" className="fill-muted" fontSize={9.5}>{money(d.bull)}</text>
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-muted">
        <span className="flex items-center gap-1.5"><span aria-hidden className="h-2.5 w-4 rounded-sm border border-accent bg-surface2" />bear to bull</span>
        <span className="flex items-center gap-1.5"><span aria-hidden className="h-3 w-0.5 bg-ink" />base</span>
        <span className="flex items-center gap-1.5"><span aria-hidden className="h-2 w-2 bg-amber" />price</span>
      </figcaption>
    </figure>
  )
}

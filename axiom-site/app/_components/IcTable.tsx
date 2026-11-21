const IC = [
  ['1', '-0.002', '+0.010', '0.9'],
  ['3', '-0.010', '+0.019', '1.4'],
  ['6', '-0.009', '+0.037', '3.5'],
]
const SCALE = 0.04

function Bar({ v }: { v: number }) {
  const w = Math.min(Math.abs(v) / SCALE, 1) * 50
  return (
    <span aria-hidden className="relative inline-block h-1.5 w-8 sm:w-14 shrink-0 rounded-sm bg-line align-middle">
      <span className="absolute inset-y-[-2px] left-1/2 w-px bg-muted" />
      <span className={`absolute inset-y-0 ${v < 0 ? 'right-1/2 bg-down' : 'left-1/2 bg-up'}`} style={{ width: `${w}%` }} />
    </span>
  )
}

function Ic({ s }: { s: string }) {
  const v = parseFloat(s)
  return (
    <span className="flex items-center justify-end gap-1.5 sm:gap-2">
      <span className={`num ${v < 0 ? 'text-down' : 'text-up'}`}>{s}</span>
      <Bar v={v} />
    </span>
  )
}

export function IcTable() {
  return (
    <div className="overflow-x-auto rounded-md border border-line bg-surface">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">Mean Information Coefficient by months ahead, as built versus v5, with the v5 t-stat</caption>
        <thead>
          <tr className="border-b border-line bg-surface2 font-mono text-xs uppercase tracking-wider text-muted">
            <th scope="col" className="px-2 py-2 text-left font-normal">Months</th>
            <th scope="col" className="px-2 py-2 text-right font-normal">As built</th>
            <th scope="col" className="px-2 py-2 text-right font-normal">v5</th>
            <th scope="col" className="whitespace-nowrap px-2 py-2 text-right font-normal">t-stat</th>
          </tr>
        </thead>
        <tbody>
          {IC.map(([m, a, v, t]) => (
            <tr key={m} className="border-b border-line last:border-0">
              <th scope="row" className="num px-2 py-2.5 text-left font-normal text-ink">{m}</th>
              <td className="px-2 py-2.5"><Ic s={a} /></td>
              <td className="px-2 py-2.5"><Ic s={v} /></td>
              <td className="num px-2 py-2.5 text-right text-ink">{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-2 py-2 font-mono text-[11px] text-muted">Bars share one scale, ±0.04. Green is above zero, red is below.</p>
    </div>
  )
}

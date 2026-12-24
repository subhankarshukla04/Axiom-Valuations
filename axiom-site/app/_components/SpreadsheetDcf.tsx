'use client'
import { useEffect, useRef, useState } from 'react'
import { AAPL_AS_OF, AAPL_SNAPSHOT as S, SHEET, SHEET_COLS, SHEET_CYCLE, SHEET_HEAD, SHEET_ROWS } from '../_lib/aapl'

const FIRST_ROW = 2

export function SpreadsheetDcf() {
  const [sel, setSel] = useState('D6')
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const idx = useRef(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (paused || reduced) return
    const t = setInterval(() => {
      idx.current = (idx.current + 1) % SHEET_CYCLE.length
      setSel(SHEET_CYCLE[idx.current])
    }, 2500)
    return () => clearInterval(t)
  }, [paused, reduced])

  function choose(ref: string) {
    setSel(ref)
    const i = SHEET_CYCLE.indexOf(ref)
    if (i >= 0) idx.current = i
  }

  function onKey(e: React.KeyboardEvent) {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (!d) return
    e.preventDefault()
    let c = SHEET_COLS.indexOf(sel[0]) + d[0]
    let r = Number(sel.slice(1)) + d[1]
    for (let guard = 0; guard < 12; guard++) {
      const ref = `${SHEET_COLS[c]}${r}`
      if (SHEET_COLS[c] && SHEET[ref]) {
        choose(ref)
        root.current?.querySelector<HTMLButtonElement>(`[data-ref="${ref}"]`)?.focus()
        return
      }
      c += d[0]; r += d[1]
      if (c < 0 || c > 6 || r < FIRST_ROW || r > 8) return
    }
  }

  const cell = SHEET[sel]
  const selCol = sel[0]
  const selRow = Number(sel.slice(1))
  const value = cell.v

  return (
    <div
      ref={root}
      role="group"
      aria-label="Example DCF spreadsheet for Apple, with formulas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="overflow-hidden rounded-lg border border-line bg-surface"
    >
      <div className="flex items-center justify-between border-b border-line px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
        <span><span className="text-ink">AAPL</span> · 10-yr DCF<span className="max-sm:hidden"> · years 1–5</span></span>
        <span className="whitespace-nowrap">as of {AAPL_AS_OF}</span>
      </div>

      <div className="flex items-stretch border-b border-line font-mono text-xs">
        <span className="flex w-12 items-center justify-center border-r border-line bg-surface2 text-accent">{sel}</span>
        <span aria-hidden className="flex w-8 items-center justify-center border-r border-line italic text-muted">fx</span>
        <span className="min-w-0 flex-1 truncate px-3 py-2 text-ink" aria-live="off">{cell.f}</span>
        <span className="hidden items-center border-l border-line px-3 text-muted sm:flex">
          = <span className={`ml-1 ${cell.kind === 'input' ? 'text-amber-ink' : 'text-ink'}`}>{value}</span>
        </span>
      </div>

      <table className="w-full table-fixed border-collapse font-mono text-[11px] sm:text-xs" onKeyDown={onKey}>
        <caption className="sr-only">Five-year free cash flow projection for Apple in billions of dollars. Amber cells are inputs; plain cells are formulas.</caption>
        <colgroup>
          <col className="w-5 sm:w-7" />
          <col className="w-[62px] sm:w-[88px]" />
          {SHEET_COLS.slice(1).map((c) => <col key={c} />)}
        </colgroup>
        <thead>
          <tr className="bg-surface2 text-muted">
            <th className="border border-line" aria-hidden />
            {SHEET_COLS.map((c) => (
              <th key={c} scope="col" className={`border border-line py-1 text-center font-normal transition-colors duration-150 ${c === selCol ? 'text-accent' : ''}`}>
                <span aria-hidden>{c}</span>
                <span className="sr-only">{SHEET_HEAD[SHEET_COLS.indexOf(c)]}</span>
              </th>
            ))}
          </tr>
          <tr className="text-muted">
            <th className="border border-line bg-surface2 text-center font-normal" aria-hidden>1</th>
            {SHEET_HEAD.map((h, i) => (
              <th key={i} scope="col" className="border border-line px-1 py-1.5 text-right font-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SHEET_ROWS.map((label, ri) => {
            const row = ri + FIRST_ROW
            return (
              <tr key={label}>
                <th scope="row" className={`border border-line bg-surface2 text-center font-normal transition-colors duration-150 ${row === selRow ? 'text-accent' : 'text-muted'}`}>
                  <span aria-hidden>{row}</span>
                </th>
                <th scope="row" className="truncate border border-line px-1 py-1.5 text-left font-normal text-ink sm:px-2">{label}</th>
                {SHEET_COLS.slice(1).map((c) => {
                  const ref = `${c}${row}`
                  const d = SHEET[ref]
                  const active = ref === sel
                  if (!d) return <td key={c} className="border border-line" />
                  return (
                    <td key={c} className="border border-line p-0">
                      <button
                        type="button"
                        data-ref={ref}
                        tabIndex={active ? 0 : -1}
                        aria-label={`${ref}, ${label}, ${d.v}. ${d.f}`}
                        aria-current={active ? 'true' : undefined}
                        onClick={() => choose(ref)}
                        className={`block w-full px-1 py-1.5 text-right transition-colors duration-150 sm:px-2 ${
                          d.kind === 'input' ? 'bg-amber-bg text-amber-ink' : 'text-ink hover:bg-surface2'
                        } ${active ? '!outline !outline-2 !-outline-offset-2 !outline-accent' : ''}`}
                      >
                        {d.v}
                      </button>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line bg-surface2 px-3 py-2 font-mono text-[11px] text-muted">
        <span>
          DCF/share <span className="text-ink">{S.dcfPerShare}</span> · Price <span className="text-ink">{S.price}</span> · WACC <span className="text-ink">{S.waccPct}</span> · g <span className="text-ink">{S.terminalGrowthPct}</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5"><span aria-hidden className="h-2 w-2 border border-amber bg-amber-bg" />input</span>
          <span className="flex items-center gap-1.5"><span aria-hidden className="h-2 w-2 border border-muted" />formula</span>
        </span>
      </div>
    </div>
  )
}

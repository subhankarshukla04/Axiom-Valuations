// Snapshot of the demo's AAPL valuation (seed, valuation_results id 1), $ billions.
export const AAPL_AS_OF = '23 Nov 2026'
export const AAPL_SNAPSHOT = {
  taxPct: '17.0%',
  waccPct: '10.25%',
  ebitMarginPct: '33.0%',
  terminalGrowthPct: '2.5%',
  dcfPerShare: '$147.43',
  impliedGrowthPct: '37.8%',
  consensusGrowthPct: '10.3%',
  price: '$342.56',
}

export type CellKind = 'input' | 'calc'
export type Cell = { v: string; kind: CellKind; f: string }

export const SHEET_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
export const SHEET_HEAD = ['$B', 'TTM', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5']
export const SHEET_ROWS = ['Growth', 'Discount', 'Revenue', 'EBIT', 'NOPAT', 'FCF', 'PV of FCF']

const L = (c: number) => SHEET_COLS[c]
const prev = (c: number) => L(c - 1)

const growth = ['10.3%', '8.1%', '7.4%', '6.7%', '6.0%']
const disc = ['0.952', '0.864', '0.784', '0.711', '0.645']
const rev = ['528.2', '571.1', '613.5', '654.7', '694.1']
const ebit = ['174.4', '188.5', '202.5', '216.1', '229.1']
const nopat = ['144.7', '156.5', '168.1', '179.4', '190.2']
const fcf = ['144.3', '156.6', '168.9', '181.0', '192.7']
const pv = ['137.4', '135.3', '132.4', '128.7', '124.2']

// rows 2..8 (sheet row numbers), columns B..G (index 1..6)
export const SHEET: Record<string, Cell> = {}
function put(ref: string, v: string, kind: CellKind, f: string) { SHEET[ref] = { v, kind, f } }

put('B4', '478.8', 'input', 'input: total revenue, trailing twelve months (Yahoo Finance)')
put('B5', '158.1', 'input', 'input: EBITDA 171.5 − D&A 13.4 (Yahoo Finance)')
for (let i = 0; i < 5; i++) {
  const c = i + 2
  const k = L(c)
  put(`${k}2`, growth[i], 'input', `input: growth, year ${i + 1}${i < 2 ? ' (analyst consensus)' : ' (fading to terminal)'}`)
  put(`${k}3`, disc[i], 'calc', `${k}3 = 1 / (1 + WACC ${AAPL_SNAPSHOT.waccPct})^${i + 0.5}  (mid-year)`)
  put(`${k}4`, rev[i], 'calc', `${k}4 = ${prev(c)}4 × (1 + ${k}2)`)
  put(`${k}5`, ebit[i], 'calc', `${k}5 = ${k}4 × EBIT margin ${AAPL_SNAPSHOT.ebitMarginPct}`)
  put(`${k}6`, nopat[i], 'calc', `${k}6 = ${k}5 × (1 − tax ${AAPL_SNAPSHOT.taxPct})`)
  put(`${k}7`, fcf[i], 'calc', `${k}7 = ${k}6 + D&A − capex − ΔWC`)
  put(`${k}8`, pv[i], 'calc', `${k}8 = ${k}7 × ${k}3`)
}
export const SHEET_CYCLE = ['D6', 'D5', 'D4', 'D7', 'D8', 'D3', 'C2', 'B4']

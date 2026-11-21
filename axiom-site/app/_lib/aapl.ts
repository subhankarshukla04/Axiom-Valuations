// Snapshot of the demo's AAPL valuation (seed, valuation_results id 1), $ billions.
export const AAPL_AS_OF = '21 Nov 2026'
export const AAPL_SNAPSHOT = {
  taxPct: '17.0%',
  waccPct: '10.2%',
  ebitMarginPct: '33.0%',
  terminalGrowthPct: '2.8%',
  dcfPerShare: '$152.83',
  price: '$342.56',
}

export type CellKind = 'input' | 'calc'
export type Cell = { v: string; kind: CellKind; f: string }

export const SHEET_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
export const SHEET_HEAD = ['$B', 'TTM', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5']
export const SHEET_ROWS = ['Growth', 'Discount', 'Revenue', 'EBIT', 'NOPAT', 'FCF', 'PV of FCF']

const L = (c: number) => SHEET_COLS[c]
const prev = (c: number) => L(c - 1)

const growth = ['8.1%', '8.1%', '6.4%', '6.4%', '4.6%']
const disc = ['0.907', '0.823', '0.747', '0.678', '0.615']
const rev = ['517.7', '559.8', '595.4', '633.2', '662.1']
const ebit = ['170.9', '184.8', '196.5', '209.0', '218.6']
const nopat = ['141.9', '153.4', '163.1', '173.5', '181.4']
const fcf = ['141.4', '153.5', '163.9', '175.1', '183.8']
const pv = ['128.3', '126.4', '122.5', '118.7', '113.0']

// rows 2..8 (sheet row numbers), columns B..G (index 1..6)
export const SHEET: Record<string, Cell> = {}
function put(ref: string, v: string, kind: CellKind, f: string) { SHEET[ref] = { v, kind, f } }

put('B4', '478.8', 'input', 'input: total revenue, trailing twelve months (Yahoo Finance)')
put('B5', '158.1', 'input', 'input: EBITDA 171.5 − D&A 13.4 (Yahoo Finance)')
for (let i = 0; i < 5; i++) {
  const c = i + 2
  const k = L(c)
  put(`${k}2`, growth[i], 'input', `input: growth, year ${i + 1}`)
  put(`${k}3`, disc[i], 'calc', `${k}3 = 1 / (1 + WACC ${AAPL_SNAPSHOT.waccPct})^${i + 1}`)
  put(`${k}4`, rev[i], 'calc', `${k}4 = ${prev(c)}4 × (1 + ${k}2)`)
  put(`${k}5`, ebit[i], 'calc', `${k}5 = ${k}4 × EBIT margin ${AAPL_SNAPSHOT.ebitMarginPct}`)
  put(`${k}6`, nopat[i], 'calc', `${k}6 = ${k}5 × (1 − tax ${AAPL_SNAPSHOT.taxPct})`)
  put(`${k}7`, fcf[i], 'calc', `${k}7 = ${k}6 + D&A − capex − ΔWC`)
  put(`${k}8`, pv[i], 'calc', `${k}8 = ${k}7 × ${k}3`)
}
export const SHEET_CYCLE = ['D6', 'D5', 'D4', 'D7', 'D8', 'D3', 'C2', 'B4']

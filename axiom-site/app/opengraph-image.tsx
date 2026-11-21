import { ImageResponse } from 'next/og'

export const alt = 'Axiom: a stock valuation that shows its work'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96, background: '#0A0E14', color: '#4C8DFF' }}>
        <div style={{ fontSize: 36, letterSpacing: 8, fontWeight: 700 }}>AXIOM</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.08, marginTop: 40, color: '#E7ECF3' }}>Value any US stock. See every assumption.</div>
        <div style={{ fontSize: 30, marginTop: 40, color: '#8A94A6' }}>10-year DCF. Bear, base and bull. Open source.</div>
      </div>
    ),
    size,
  )
}

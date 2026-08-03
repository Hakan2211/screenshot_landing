import { T, rng } from './theme.mjs'

/**
 * Seeded OHLC random walk.
 * `shape` picks the day's character so a wall of thumbnails doesn't look cloned:
 *   pop   — morning spike then fade      spike — parabolic into a hard flush
 *   trend — steady grind up              fade  — downtrend all session
 *   chop  — range-bound                  vshape— sell off, reclaim
 */
export function candles(seed, n = 60, { start = 4.2, vol = 0.06, shape = 'pop' } = {}) {
  const r = rng(seed)
  const curve = {
    pop: (p) => (p < 0.35 ? 2.4 : p < 0.6 ? 0.1 : -0.35),
    spike: (p) => (p < 0.5 ? 2.9 : p < 0.62 ? -1.2 : -1.9),
    trend: () => 1.0,
    fade: (p) => (p < 0.12 ? 1.2 : -1.0),
    chop: (p) => Math.sin(p * Math.PI * 3.2) * 1.1,
    vshape: (p) => (p < 0.45 ? -1.5 : 1.9),
  }[shape]

  const drift = 0.02
  const out = []
  let px = start
  for (let i = 0; i < n; i++) {
    const p = i / n
    const o = px
    const move = drift * curve(p) + (r() - 0.5) * vol
    const c = Math.max(0.4, o + move)
    const hi = Math.max(o, c) + r() * vol * 0.7
    const lo = Math.min(o, c) - r() * vol * 0.7
    // volume clusters around the action, like a real session
    const v = 0.2 + r() * 0.5 + Math.abs(curve(p)) * 0.18
    out.push({ o, h: hi, l: lo, c, v: Math.min(1, v) })
    px = c
  }
  return out
}

/** Dark candlestick chart with a volume panel — the "chart screenshot" look. */
export function candleChart(seed, w, h, opts = {}) {
  const { n = 55, grid = true, vwap = true, label = null } = opts
  const data = candles(seed, n, opts)
  const volH = h * 0.18
  const priceH = h - volH - 6
  const lo = Math.min(...data.map((d) => d.l))
  const hi = Math.max(...data.map((d) => d.h))
  const pad = (hi - lo) * 0.08
  const y = (v) => priceH - ((v - lo + pad) / (hi - lo + pad * 2)) * priceH
  const cw = w / n
  const bw = Math.max(1.6, cw * 0.6)

  const bars = data
    .map((d, i) => {
      const x = i * cw + cw / 2
      const up = d.c >= d.o
      const col = up ? T.profit : T.loss
      const top = y(Math.max(d.o, d.c))
      const bot = y(Math.min(d.o, d.c))
      return `<line x1="${x.toFixed(1)}" y1="${y(d.h).toFixed(1)}" x2="${x.toFixed(1)}" y2="${y(d.l).toFixed(1)}" stroke="${col}" stroke-width="1"/>
      <rect x="${(x - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" fill="${col}"/>`
    })
    .join('')

  const vols = data
    .map((d, i) => {
      const x = i * cw + cw / 2
      const bh = d.v * volH
      const col = d.c >= d.o ? 'rgba(52,211,153,.45)' : 'rgba(248,113,113,.45)'
      return `<rect x="${(x - bw / 2).toFixed(1)}" y="${(h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${col}"/>`
    })
    .join('')

  // simple moving average as the "VWAP" line
  let vwapPath = ''
  if (vwap) {
    const k = 9
    const pts = data.map((d, i) => {
      const s = data.slice(Math.max(0, i - k), i + 1)
      const avg = s.reduce((a, b) => a + b.c, 0) / s.length
      return `${(i * cw + cw / 2).toFixed(1)},${y(avg).toFixed(1)}`
    })
    vwapPath = `<polyline points="${pts.join(' ')}" fill="none" stroke="#6ea8fe" stroke-width="1.2" opacity=".75"/>`
  }

  const gridLines = grid
    ? Array.from({ length: 4 }, (_, i) => {
        const gy = ((i + 1) / 5) * priceH
        return `<line x1="0" y1="${gy.toFixed(1)}" x2="${w}" y2="${gy.toFixed(1)}" stroke="${T.line}" stroke-width=".6" opacity=".5"/>`
      }).join('')
    : ''

  const tag = label
    ? `<text x="8" y="15" fill="${T.muted}" font-size="10" font-family="Segoe UI" font-weight="600">${label}</text>`
    : ''

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="none">
    <rect width="${w}" height="${h}" fill="#0a1020"/>${gridLines}${vwapPath}${bars}${vols}${tag}
  </svg>`
}

/** Equity curve: emerald area rising, faint red drawdown band beneath. */
export function equityCurve(seed, w, h) {
  const r = rng(seed)
  const n = 90
  const pts = []
  let v = 0
  let peak = 0
  const dd = []
  for (let i = 0; i < n; i++) {
    v += (r() - 0.38) * 900 + 150
    v = Math.max(v, -800)
    peak = Math.max(peak, v)
    pts.push(v)
    dd.push(v - peak)
  }
  const max = Math.max(...pts) * 1.08
  const min = Math.min(...pts, -400) * 1.4
  const x = (i) => (i / (n - 1)) * w
  const y = (val) => h - ((val - min) / (max - min)) * h

  const line = pts.map((p, i) => `${x(i).toFixed(1)},${y(p).toFixed(1)}`).join(' ')
  const area = `${x(0)},${h} ${line} ${x(n - 1)},${h}`

  const ddScale = h * 0.28
  const ddMin = Math.min(...dd) || -1
  const ddLine = dd
    .map((d, i) => `${x(i).toFixed(1)},${(h - (d / ddMin) * ddScale).toFixed(1)}`)
    .join(' ')
  const ddArea = `${x(0)},${h} ${ddLine} ${x(n - 1)},${h}`

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="none">
    <defs>
      <linearGradient id="eq" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${T.profit}" stop-opacity=".34"/>
        <stop offset="100%" stop-color="${T.profit}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${Array.from({ length: 4 }, (_, i) => {
      const gy = ((i + 1) / 5) * h
      return `<line x1="0" y1="${gy.toFixed(1)}" x2="${w}" y2="${gy.toFixed(1)}" stroke="${T.line}" stroke-width=".7" opacity=".55"/>`
    }).join('')}
    <polygon points="${ddArea}" fill="${T.loss}" opacity=".10"/>
    <polygon points="${area}" fill="url(#eq)"/>
    <polyline points="${line}" fill="none" stroke="${T.profit}" stroke-width="2" stroke-linejoin="round"/>
  </svg>`
}

/**
 * Vertical bar chart. `bars` = [{label, value}] — green above zero, red below.
 * Reserves vertical room for the value labels so tall bars never clip.
 */
export function barChart(bars, w, h, { labelSize = 10, valueFmt = null, barMax = 58 } = {}) {
  const vals = bars.map((b) => b.value)
  const max = Math.max(...vals, 0)
  const min = Math.min(...vals, 0)
  const span = max - min || 1
  // Extra label room when values are drawn — a negative bar puts its value
  // just under the bar, which would otherwise land on the axis label.
  const labelH = valueFmt ? 30 : 20
  const valuePad = valueFmt ? 15 : 4
  const plotH = h - labelH
  const usable = plotH - valuePad * 2
  const zeroY = valuePad + (max / span) * usable
  const slot = w / bars.length
  const bw = Math.min(slot * 0.54, barMax)

  const items = bars
    .map((b, i) => {
      const cx = i * slot + slot / 2
      const bh = (Math.abs(b.value) / span) * usable
      const yTop = b.value >= 0 ? zeroY - bh : zeroY
      const col = b.value >= 0 ? T.profit : T.loss
      const ty = b.value >= 0 ? yTop - 5 : yTop + bh + 12
      const valTxt = valueFmt
        ? `<text x="${cx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${col}" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Segoe UI">${valueFmt(b.value)}</text>`
        : ''
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="3" fill="${col}" opacity=".92"/>
      ${valTxt}
      <text x="${cx.toFixed(1)}" y="${h - 5}" fill="${T.muted}" font-size="${labelSize}" text-anchor="middle" font-family="Segoe UI">${b.label}</text>`
    })
    .join('')

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
    <line x1="0" y1="${zeroY.toFixed(1)}" x2="${w}" y2="${zeroY.toFixed(1)}" stroke="${T.line2}" stroke-width="1"/>
    ${items}
  </svg>`
}

/** Horizontal progress bar. */
export function progress(pct, { color = T.brand, h = 6 } = {}) {
  return `<div style="height:${h}px;background:${T.card2};border-radius:99px;overflow:hidden">
    <div style="width:${Math.min(100, pct)}%;height:100%;background:${color};border-radius:99px"></div>
  </div>`
}

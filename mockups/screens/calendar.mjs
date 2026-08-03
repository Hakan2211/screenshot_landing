import { T, rng } from '../theme.mjs'
import { sidebar } from '../shell.mjs'

export const id = 'calendar'

export const css = `
.cal-card{flex:1;display:flex;flex-direction:column;min-height:0}
.dow{display:grid;grid-template-columns:repeat(7,1fr);gap:9px;margin-bottom:9px}
.dow span{
  font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;
  color:${T.faint};text-align:center;
}
.weeks{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:1fr;gap:9px;flex:1;min-height:0}
.day{
  border:1px solid ${T.line};border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;
  background:${T.card};position:relative;
}
.day.out{background:transparent;border-color:rgba(34,49,78,.45)}
.day-n{font-size:11.5px;color:${T.faint};font-weight:600}
.day.out .day-n{opacity:.4}
.day-v{margin-top:auto;font-size:15px;font-weight:750;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.day-t{font-size:10.5px;color:${T.muted};margin-top:1px}
.goal{position:absolute;right:9px;top:9px;width:6px;height:6px;border-radius:50%;background:${T.profit}}
.metrics{display:flex;gap:22px;align-items:center}
.metric .l{font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${T.faint}}
.metric .v{font-size:18px;font-weight:750;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
`

export function render() {
  // July 2026 starts on a Wednesday; Monday-start grid.
  const r = rng(5)
  const daysInMonth = 31
  const lead = 2 // Mon, Tue belong to June
  const cells = []
  for (let i = 0; i < lead; i++) cells.push({ out: true, n: 29 + i })

  for (let d = 1; d <= daysInMonth; d++) {
    const dow = (lead + d - 1) % 7
    const weekend = dow >= 5
    if (weekend) {
      cells.push({ n: d, flat: true })
      continue
    }
    const roll = r()
    if (roll < 0.24) {
      cells.push({ n: d, flat: true })
    } else if (roll < 0.72) {
      const v = Math.round(180 + r() * 1300)
      cells.push({ n: d, v, trades: 1 + Math.floor(r() * 4), goal: v > 500 && r() > 0.45 })
    } else {
      cells.push({ n: d, v: -Math.round(90 + r() * 700), trades: 1 + Math.floor(r() * 3) })
    }
  }
  while (cells.length % 7) cells.push({ out: true, n: cells.length - lead - daysInMonth + 1 })

  const maxAbs = Math.max(...cells.filter((c) => c.v).map((c) => Math.abs(c.v)))

  // Derive the header metrics from the grid so the screenshot is self-consistent.
  const active = cells.filter((c) => !c.out && c.v)
  const total = active.reduce((a, c) => a + c.v, 0)
  const trades = active.reduce((a, c) => a + c.trades, 0)
  const green = active.filter((c) => c.v > 0).length
  const goals = active.filter((c) => c.goal).length
  const winRate = Math.round((green / active.length) * 100)

  const cellHtml = cells
    .map((c) => {
      if (c.out) return `<div class="day out"><div class="day-n">${c.n}</div></div>`
      if (!c.v) return `<div class="day"><div class="day-n">${c.n}</div></div>`
      const intensity = 0.1 + (Math.abs(c.v) / maxAbs) * 0.3
      const rgb = c.v > 0 ? '5,150,105' : '248,113,113'
      const border = c.v > 0 ? 'rgba(5,150,105,.45)' : 'rgba(248,113,113,.4)'
      return `<div class="day" style="background:rgba(${rgb},${intensity.toFixed(2)});border-color:${border}">
        <div class="day-n">${c.n}</div>
        ${c.goal ? '<span class="goal"></span>' : ''}
        <div class="day-v ${c.v > 0 ? 'pnl-up' : 'pnl-down'}">${c.v > 0 ? '+' : '-'}$${Math.abs(c.v).toLocaleString('en-US')}</div>
        <div class="day-t">${c.trades} trade${c.trades > 1 ? 's' : ''}</div>
      </div>`
    })
    .join('')

  return `${sidebar('calendar')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Calendar</div>
        <div class="page-sub">Track your daily performance</div>
      </div>
      <div class="head-right">
        <span class="btn ghost">‹</span>
        <span style="font-size:15px;font-weight:650;min-width:104px;text-align:center">July 2026</span>
        <span class="btn ghost">›</span>
        <span class="btn">Today</span>
      </div>
    </div>

    <div class="card" style="padding:14px 18px">
      <div class="metrics">
        <div class="metric"><div class="l">Monthly P&L</div><div class="v ${total >= 0 ? 'pnl-up' : 'pnl-down'}">${total >= 0 ? '+' : '-'}$${Math.abs(total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></div>
        <div class="metric"><div class="l">Trades</div><div class="v">${trades}</div></div>
        <div class="metric"><div class="l">Green days</div><div class="v">${green} / ${active.length}</div></div>
        <div class="metric"><div class="l">Day win rate</div><div class="v">${winRate}%</div></div>
        <div class="metric" style="margin-left:auto"><div class="l">Goal days hit</div><div class="v pnl-up">${goals}</div></div>
      </div>
    </div>

    <div class="card cal-card">
      <div class="dow"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
      <div class="weeks">${cellHtml}</div>
    </div>
  </main>`
}

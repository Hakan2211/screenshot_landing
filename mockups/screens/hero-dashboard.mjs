import { sidebar } from '../shell.mjs'
import { statCard, cardHead, pills, STAT_CSS } from '../parts.mjs'
import { equityCurve, barChart } from '../charts.mjs'

export const id = 'hero-dashboard'

export const css =
  STAT_CSS +
  `
.eq{height:414px;display:flex;flex-direction:column}
.plot{flex:1;min-height:0}
.bottom{flex:1;display:flex;gap:13px;min-height:0}
.bottom .card{flex:1;display:flex;flex-direction:column;min-width:0}
`

export function render() {
  const tickers = [
    { label: 'SOUN', value: 4820 },
    { label: 'NVDA', value: 3110 },
    { label: 'TSLA', value: 2240 },
    { label: 'GME', value: 1180 },
    { label: 'AMC', value: -640 },
    { label: 'RIVN', value: -890 },
  ]
  const setups = [
    { label: 'Gap & Go', value: 5940 },
    { label: 'ABCD', value: 3420 },
    { label: 'VWAP rec', value: 2180 },
    { label: 'Halt resume', value: 940 },
    { label: 'Fade', value: -1630 },
  ]
  const k = (v) => `${v >= 0 ? '+' : '-'}$${(Math.abs(v) / 1000).toFixed(1)}k`

  return `${sidebar('dashboard')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-sub">214 trades · Jan 2 – Jul 31, 2026</div>
      </div>
      <div class="head-right">
        ${pills(['Overview', 'Performance', 'Distribution', 'Discipline'], 0, { brand: true })}
      </div>
    </div>

    <div class="row">
      ${statCard({ label: 'Net P&L', value: '$12,847.50', cls: 'pnl-up', delta: '+18.2% vs prev' })}
      ${statCard({ label: 'Win rate', value: '61.4%', sub: '131 W · 83 L' })}
      ${statCard({ label: 'Profit factor', value: '2.31', sub: 'gross $22.4k / $9.7k' })}
      ${statCard({ label: 'Avg win / loss', value: '$412 / -$187', sub: 'ratio 2.20' })}
      ${statCard({ label: 'Avg R', value: '1.8R', sub: 'expectancy 0.61R' })}
      ${statCard({ label: 'Best / worst', value: '$2,140 / -$890', sub: 'single trade' })}
    </div>

    <div class="card eq">
      ${cardHead(
        'Equity curve',
        `<span class="chip">max drawdown −$2,180</span>${pills(['1M', '3M', '6M', 'YTD', '1Y', 'ALL'], 3)}`,
      )}
      <div class="plot">${equityCurve(7, 1240, 330)}</div>
    </div>

    <div class="bottom">
      <div class="card">
        ${cardHead('P&L by ticker', '<span class="chip">top 6 of 41</span>')}
        <div class="plot">${barChart(tickers, 600, 268, { valueFmt: k })}</div>
      </div>
      <div class="card">
        ${cardHead('P&L by setup', '<span class="chip">5 setups</span>')}
        <div class="plot">${barChart(setups, 600, 268, { labelSize: 9.5, valueFmt: k })}</div>
      </div>
    </div>
  </main>`
}

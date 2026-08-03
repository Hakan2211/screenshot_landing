import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { cardHead, pills, STAT_CSS } from '../parts.mjs'
import { barChart } from '../charts.mjs'

export const id = 'dashboard-performance'

export const css =
  STAT_CSS +
  `
.chartcard{height:352px;display:flex;flex-direction:column}
.plot{flex:1;min-height:0}
.tablecard{flex:1;display:flex;flex-direction:column;min-height:0;padding:16px 4px 4px}
.tablewrap{flex:1;padding:0 12px;overflow:hidden}
.select{
  display:inline-flex;align-items:center;gap:9px;padding:7px 12px;background:${T.card};
  border:1px solid ${T.line};border-radius:8px;font-size:13px;color:${T.dim};
}
.sortcol{color:${T.profit}}
`

const rows = [
  ['Nano (&lt; $50M)', 18, '55.6%', 1240, '0.42R', '1.4R'],
  ['Micro ($50–300M)', 74, '68.9%', 6240, '0.94R', '2.3R'],
  ['Small ($300M–2B)', 61, '62.3%', 4980, '0.71R', '1.9R'],
  ['Mid ($2–10B)', 39, '53.8%', 2210, '0.28R', '1.1R'],
  ['Large (&gt; $10B)', 22, '36.4%', -1830, '-0.51R', '-0.6R'],
  ['Untagged', 0, '–', 0, '–', '–'],
]

export function render() {
  const buckets = [
    { label: 'Nano', value: 1240 },
    { label: 'Micro', value: 6240 },
    { label: 'Small', value: 4980 },
    { label: 'Mid', value: 2210 },
    { label: 'Large', value: -1830 },
  ]
  const k = (v) => `${v >= 0 ? '+' : '-'}$${Math.abs(v).toLocaleString('en-US')}`

  const tr = rows
    .map(([b, n, wr, pnl, exp, r]) => {
      const empty = n === 0
      return `
    <tr${empty ? ` style="opacity:.55"` : ''}>
      <td style="font-weight:650;color:${T.ink}">${b}</td>
      <td class="num">${empty ? '0' : n}</td>
      <td class="num">${wr}</td>
      <td class="num ${empty ? 'faint' : pnl >= 0 ? 'pnl-up' : 'pnl-down'}" style="font-weight:700">${empty ? '–' : k(pnl)}</td>
      <td class="num">${exp}</td>
      <td class="num">${r}</td>
    </tr>`
    })
    .join('')

  const totals = `
    <tr style="border-top:1px solid ${T.line2}">
      <td style="font-weight:750;color:${T.ink}">All trades</td>
      <td class="num" style="font-weight:700">214</td>
      <td class="num" style="font-weight:700">61.4%</td>
      <td class="num pnl-up" style="font-weight:750">+$12,840</td>
      <td class="num" style="font-weight:700">0.61R</td>
      <td class="num" style="font-weight:700">1.8R</td>
    </tr>`

  return `${sidebar('dashboard')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-sub">214 trades · Jan 2 – Jul 31, 2026</div>
      </div>
      <div class="head-right">
        ${pills(['Overview', 'Performance', 'Distribution', 'Discipline'], 1, { brand: true })}
      </div>
    </div>

    <div class="filters" style="display:flex;align-items:center;gap:10px">
      <span class="select">Dimension: Market cap ▾</span>
      ${pills(['Net P&L', 'Win rate', 'Expectancy'], 0)}
      <span class="chip" style="margin-left:auto">Untagged trades pooled separately</span>
    </div>

    <div class="card chartcard">
      ${cardHead('Net P&L by market cap', '<span class="chip">214 trades across 5 buckets</span>')}
      <div class="plot">${barChart(buckets, 1240, 268, { labelSize: 12, barMax: 96, valueFmt: k })}</div>
    </div>

    <div class="card tablecard">
      <div style="padding:0 12px 12px"><div class="card-title">Breakdown</div></div>
      <div class="tablewrap">
        <table>
          <thead><tr>
            <th>Bucket</th><th class="num">Trades</th><th class="num">Win rate</th>
            <th class="num sortcol">Net P&L ↓</th><th class="num">Expectancy</th><th class="num">Avg R</th>
          </tr></thead>
          <tbody>${tr}${totals}</tbody>
        </table>
      </div>
    </div>
  </main>`
}

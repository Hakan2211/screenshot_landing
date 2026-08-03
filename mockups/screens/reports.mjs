import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { cardHead, pills, STAT_CSS } from '../parts.mjs'
import { barChart } from '../charts.mjs'

export const id = 'reports'

export const css =
  STAT_CSS +
  `
.charts{display:flex;gap:13px;height:352px}
.charts .card{flex:1;display:flex;flex-direction:column;min-width:0}
.plot{flex:1;min-height:0}
.tables{flex:1;display:flex;gap:13px;min-height:0}
.tablecard{flex:1;display:flex;flex-direction:column;min-height:0;padding:16px 4px 4px;min-width:0}
.tablewrap{flex:1;padding:0 12px;overflow:hidden}
`

const rows = [
  ['Open 9:30–10:30', 96, '71.9%', 9420, '1.12R', 'Best window'],
  ['Late morning 10:30–12:00', 44, '61.4%', 3180, '0.58R', ''],
  ['Midday 12:00–14:00', 38, '38.2%', -2130, '-0.44R', 'Biggest leak'],
  ['Afternoon 14:00–15:30', 25, '56.0%', 1490, '0.31R', ''],
  ['Close 15:30–16:00', 11, '45.5%', 887, '0.19R', ''],
]

export function render() {
  const dow = [
    { label: 'Mon', value: 1840 },
    { label: 'Tue', value: 4620 },
    { label: 'Wed', value: 1120 },
    { label: 'Thu', value: 3910 },
    { label: 'Fri', value: -1640 },
  ]
  const tod = [
    { label: 'Open', value: 9420 },
    { label: 'Late AM', value: 3180 },
    { label: 'Midday', value: -2130 },
    { label: 'Afternoon', value: 1490 },
    { label: 'Close', value: 887 },
  ]
  const k = (v) => `${v >= 0 ? '+' : '-'}$${(Math.abs(v) / 1000).toFixed(1)}k`

  const tr = rows
    .map(
      ([b, n, wr, pnl, exp, note]) => `
    <tr>
      <td style="font-weight:650;color:${T.ink}">${b}</td>
      <td class="num">${n}</td>
      <td class="num">${wr}</td>
      <td class="num ${pnl >= 0 ? 'pnl-up' : 'pnl-down'}" style="font-weight:700">${pnl >= 0 ? '+' : '-'}$${Math.abs(pnl).toLocaleString('en-US')}</td>
      <td class="num">${exp}</td>
      <td>${note ? `<span class="chip${note.startsWith('Best') ? ' brand' : ''}">${note}</span>` : ''}</td>
    </tr>`,
    )
    .join('')

  return `${sidebar('reports')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Reports</div>
        <div class="page-sub">Where your edge is, and where it leaks</div>
      </div>
      <div class="head-right">
        ${pills(['Overview', 'Days & times', 'Win vs loss days', 'Drawdowns', 'Compare', 'Tags'], 1, { brand: true })}
      </div>
    </div>

    <div class="charts">
      <div class="card">
        ${cardHead('P&L by day of week', '<span class="chip">214 trades</span>')}
        <div class="plot">${barChart(dow, 600, 268, { labelSize: 11.5, valueFmt: k })}</div>
      </div>
      <div class="card">
        ${cardHead('P&L by time of day', '<span class="chip">5 buckets</span>')}
        <div class="plot">${barChart(tod, 600, 268, { labelSize: 10.5, valueFmt: k })}</div>
      </div>
    </div>

    <div class="tables">
      <div class="card tablecard">
        <div style="padding:0 12px 12px;display:flex;align-items:center">
          <div class="card-title">Time-of-day breakdown</div>
          <span class="chip" style="margin-left:auto">after commissions &amp; fees</span>
        </div>
        <div class="tablewrap">
          <table>
            <thead><tr>
              <th>Bucket</th><th class="num">Trades</th><th class="num">Win rate</th>
              <th class="num">Net P&L</th><th class="num">Exp.</th><th></th>
            </tr></thead>
            <tbody>${tr}</tbody>
          </table>
        </div>
      </div>

      <div class="card tablecard">
        <div style="padding:0 12px 12px;display:flex;align-items:center">
          <div class="card-title">Day-of-week breakdown</div>
          <span class="chip" style="margin-left:auto">Fri is the only red day</span>
        </div>
        <div class="tablewrap">
          <table>
            <thead><tr>
              <th>Day</th><th class="num">Trades</th><th class="num">Win rate</th>
              <th class="num">Net P&L</th><th class="num">Exp.</th><th></th>
            </tr></thead>
            <tbody>
              ${[
                ['Monday', 38, '57.9%', 1840, '0.34R', ''],
                ['Tuesday', 49, '69.4%', 4620, '0.88R', 'Best day'],
                ['Wednesday', 41, '56.1%', 1120, '0.21R', ''],
                ['Thursday', 47, '66.0%', 3910, '0.76R', ''],
                ['Friday', 39, '41.0%', -1640, '-0.33R', 'Worst day'],
              ]
                .map(
                  ([d, n, wr, pnl, exp, note]) => `
                <tr>
                  <td style="font-weight:650;color:${T.ink}">${d}</td>
                  <td class="num">${n}</td>
                  <td class="num">${wr}</td>
                  <td class="num ${pnl >= 0 ? 'pnl-up' : 'pnl-down'}" style="font-weight:700">${pnl >= 0 ? '+' : '-'}$${Math.abs(pnl).toLocaleString('en-US')}</td>
                  <td class="num">${exp}</td>
                  <td>${note ? `<span class="chip${note.startsWith('Best') ? ' brand' : ''}">${note}</span>` : ''}</td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </main>`
}

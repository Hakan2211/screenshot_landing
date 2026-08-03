import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'

export const id = 'import'

export const css = `
.steps{display:flex;align-items:center;gap:0}
.step{display:flex;align-items:center;gap:9px;font-size:13.5px;font-weight:600;color:${T.faint}}
.step.done{color:${T.profit}}
.step.active{color:${T.ink}}
.step-n{
  width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;
  border:1px solid ${T.line2};color:inherit;
}
.step.done .step-n{background:rgba(5,150,105,.18);border-color:rgba(5,150,105,.5)}
.step.active .step-n{background:${T.brand};border-color:${T.brand};color:#fff}
.step-line{width:64px;height:1px;background:${T.line};margin:0 16px}
.summary{display:flex;gap:0;align-items:stretch}
.sum{flex:1;padding:2px 20px;border-right:1px solid ${T.line}}
.sum:last-child{border-right:none}
.sum .l{font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${T.faint}}
.sum .v{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;letter-spacing:-.01em;margin-top:2px}
.sum .s{font-size:11.5px;color:${T.muted}}
.tablecard{flex:1;display:flex;flex-direction:column;min-height:0;padding:16px 4px 4px}
.tablewrap{flex:1;overflow:hidden;padding:0 12px}
.select{
  display:inline-flex;align-items:center;gap:9px;padding:7px 12px;background:${T.card};
  border:1px solid ${T.line};border-radius:8px;font-size:13px;color:${T.dim};
}
.foot{display:flex;align-items:center;gap:10px;padding:12px 16px 8px;border-top:1px solid ${T.line};margin-top:auto}
`

const rows = [
  ['Jul 29', 'SOUN', 'Long', '1,000', '5.10', '5.85', '$4.30', 750.0],
  ['Jul 29', 'NVDA', 'Long', '150', '128.40', '131.05', '$2.15', 397.5],
  ['Jul 29', 'GME', 'Short', '600', '24.10', '24.20', '$3.60', -60.0],
  ['Jul 28', 'TSLA', 'Long', '200', '242.80', '241.10', '$2.80', -340.0],
  ['Jul 28', 'AMC', 'Long', '500', '4.62', '4.68', '$2.05', 30.0],
  ['Jul 27', 'RIVN', 'Short', '400', '13.85', '13.51', '$2.40', 136.0],
  ['Jul 27', 'SOUN', 'Long', '800', '4.92', '5.10', '$3.10', 143.52],
  ['Jul 24', 'PLTR', 'Long', '300', '28.10', '27.88', '$2.20', -67.2],
  ['Jul 24', 'MARA', 'Long', '450', '18.40', '18.96', '$2.65', 252.0],
  ['Jul 23', 'NVDA', 'Short', '100', '132.10', '130.40', '$1.90', 170.0],
  ['Jul 23', 'GME', 'Long', '350', '23.10', '22.74', '$2.50', -126.0],
  ['Jul 22', 'SOFI', 'Long', '900', '9.14', '9.41', '$3.35', 239.65],
  ['Jul 22', 'AMC', 'Short', '700', '4.88', '4.71', '$2.95', 116.05],
  ['Jul 21', 'TSLA', 'Long', '120', '238.60', '243.20', '$1.85', 550.15],
  ['Jul 21', 'RIVN', 'Long', '500', '13.20', '13.02', '$2.55', -92.55],
  ['Jul 20', 'MARA', 'Short', '380', '19.05', '18.62', '$2.35', 161.05],
  ['Jul 20', 'SOUN', 'Long', '1,200', '5.34', '5.29', '$4.10', -64.10],
]

export function render() {
  const tr = rows
    .map(
      ([d, tk, side, qty, en, ex, fee, pnl]) => `
    <tr>
      <td>${d}</td>
      <td style="font-weight:700;color:${T.ink}">${tk}</td>
      <td><span class="chip">${side}</span></td>
      <td class="num">${qty}</td>
      <td class="num">${en}</td>
      <td class="num">${ex}</td>
      <td class="num faint">${fee}</td>
      <td class="num ${pnl >= 0 ? 'pnl-up' : 'pnl-down'}" style="font-weight:700">${pnl >= 0 ? '+' : '-'}$${Math.abs(pnl).toFixed(2)}</td>
    </tr>`,
    )
    .join('')

  return `${sidebar('import')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Import</div>
        <div class="page-sub">das_tickets_2026-07-31.csv · 61 rows</div>
      </div>
      <div class="head-right">
        <span class="select">Preset: DAS Tickets, with fees ▾</span>
      </div>
    </div>

    <div class="card" style="padding:14px 20px">
      <div class="steps">
        <div class="step done"><span class="step-n">✓</span> Choose file</div>
        <span class="step-line"></span>
        <div class="step done"><span class="step-n">✓</span> Map columns</div>
        <span class="step-line"></span>
        <div class="step active"><span class="step-n">3</span> Preview</div>
      </div>
    </div>

    <div class="card" style="padding:14px 0">
      <div class="summary">
        <div class="sum"><div class="l">New trades</div><div class="v pnl-up">23</div><div class="s">round-turns built</div></div>
        <div class="sum"><div class="l">Fills</div><div class="v">61</div><div class="s">58 new · 3 duplicates</div></div>
        <div class="sum"><div class="l">Open positions</div><div class="v">1</div><div class="s">flagged, not imported</div></div>
        <div class="sum"><div class="l">Fees parsed</div><div class="v">$147.20</div><div class="s">commission + ECN</div></div>
        <div class="sum"><div class="l">Errors</div><div class="v">0</div><div class="s">nothing skipped</div></div>
      </div>
    </div>

    <div class="card tablecard">
      <div class="tablewrap">
        <table>
          <thead><tr>
            <th>Date</th><th>Ticker</th><th>Side</th><th class="num">Qty</th>
            <th class="num">Entry</th><th class="num">Exit</th><th class="num">Fees</th><th class="num">Net P&L</th>
          </tr></thead>
          <tbody>${tr}</tbody>
        </table>
      </div>
      <div class="foot">
        <span class="faint" style="font-size:12.5px">Showing 17 of 23 trades that will be created</span>
        <span class="btn ghost" style="margin-left:auto">Back</span>
        <span class="btn primary">Import 23 trades</span>
      </div>
    </div>
  </main>`
}

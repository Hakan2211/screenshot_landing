import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { pills } from '../parts.mjs'
import { candleChart } from '../charts.mjs'

export const id = 'journal'

export const css = `
.filters{display:flex;align-items:center;gap:9px}
.search{
  flex:1;max-width:340px;display:flex;align-items:center;gap:8px;padding:7px 12px;
  background:${T.card};border:1px solid ${T.line};border-radius:8px;color:${T.faint};font-size:13px;
}
.daygroup{margin-top:2px}
.day-head{
  display:flex;align-items:center;gap:10px;padding:8px 2px 10px;font-size:13.5px;font-weight:650;color:${T.dim};
}
.day-head .count{color:${T.muted};font-weight:500}
.day-head .total{margin-left:auto;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}
.trade{
  display:flex;align-items:center;gap:14px;background:${T.card};border:1px solid ${T.line};
  border-radius:11px;padding:10px 14px 10px 10px;margin-bottom:9px;
}
.trade-img{width:126px;height:74px;border-radius:7px;overflow:hidden;flex:none;border:1px solid ${T.line}}
.trade-img svg{width:100%;height:100%}
.tk{font-size:16px;font-weight:750;letter-spacing:-.01em;width:64px}
.px{font-size:13px;color:${T.dim};font-variant-numeric:tabular-nums;width:126px}
.px small{display:block;color:${T.faint};font-size:11px;font-weight:500}
.tmeta{display:flex;gap:7px;align-items:center;flex:1;flex-wrap:wrap}
.tpnl{margin-left:auto;text-align:right;flex:none}
.tpnl .v{font-size:16px;font-weight:750;font-variant-numeric:tabular-nums}
.tpnl .r{font-size:11.5px;color:${T.muted};font-variant-numeric:tabular-nums}
`

const trade = (t) => `
  <div class="trade">
    <div class="trade-img">${candleChart(t.seed, 252, 148, { n: 34, vwap: false, shape: t.shape })}</div>
    <div class="tk">${t.ticker}</div>
    <span class="chip">${t.side}</span>
    <div class="px">${t.entry} → ${t.exit}<small>${t.size} shs · ${t.tf}</small></div>
    <div class="tmeta">
      <span class="chip brand">${t.setup}</span>
      ${t.tags.map((g) => `<span class="chip">${g}</span>`).join('')}
    </div>
    <div class="tpnl">
      <div class="v ${t.pnl >= 0 ? 'pnl-up' : 'pnl-down'}">${t.pnl >= 0 ? '+' : '-'}$${Math.abs(t.pnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
      <div class="r">${t.r}</div>
    </div>
  </div>`

export function render() {
  const day1 = [
    { seed: 11, shape: 'pop', ticker: 'SOUN', side: 'Long', entry: '5.10', exit: '5.85', size: '1,000', tf: '5m', setup: 'Gap & Go', tags: ['Small cap', 'Hot'], pnl: 750, r: '1.9R' },
    { seed: 29, shape: 'trend', ticker: 'NVDA', side: 'Long', entry: '128.40', exit: '131.05', size: '150', tf: '2m', setup: 'VWAP reclaim', tags: ['Large cap'], pnl: 397.5, r: '1.3R' },
    { seed: 43, shape: 'chop', ticker: 'GME', side: 'Short', entry: '24.10', exit: '24.20', size: '600', tf: '1m', setup: 'Fade', tags: ['Chased entry'], pnl: -60, r: '-0.3R' },
  ]
  const day2 = [
    { seed: 57, shape: 'fade', ticker: 'TSLA', side: 'Long', entry: '242.80', exit: '241.10', size: '200', tf: '5m', setup: 'ABCD', tags: ['No stop'], pnl: -340, r: '-1.1R' },
    { seed: 71, shape: 'vshape', ticker: 'AMC', side: 'Long', entry: '4.62', exit: '4.68', size: '500', tf: '2m', setup: 'Halt resume', tags: ['Micro cap'], pnl: 30, r: '0.2R' },
  ]
  const day3 = [
    { seed: 83, shape: 'fade', ticker: 'RIVN', side: 'Short', entry: '13.85', exit: '13.51', size: '400', tf: '5m', setup: 'Fade', tags: ['Small cap'], pnl: 136, r: '0.9R' },
    { seed: 97, shape: 'pop', ticker: 'SOUN', side: 'Long', entry: '4.92', exit: '5.10', size: '800', tf: '2m', setup: 'Gap & Go', tags: ['Hot', 'Reviewed'], pnl: 143.52, r: '0.8R' },
    { seed: 103, shape: 'chop', ticker: 'PLTR', side: 'Long', entry: '28.10', exit: '27.88', size: '300', tf: '5m', setup: 'VWAP reclaim', tags: ['Oversized'], pnl: -67.2, r: '-0.4R' },
  ]

  return `${sidebar('journal')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Journal</div>
        <div class="page-sub">8 trades across 3 days</div>
      </div>
      <div class="head-right">${pills(['Day', 'Week', 'Month'], 0, { brand: true })}</div>
    </div>

    <div class="filters">
      <div class="search">🔍 Search ticker, setup, note…</div>
      <span class="chip">Setup: All</span>
      <span class="chip">Status: All</span>
      <span class="chip">Tags: 2</span>
      <span class="chip">Jul 1 – Jul 31, 2026</span>
      <span class="btn ghost" style="margin-left:auto">⇩ Export CSV</span>
    </div>

    <div class="daygroup">
      <div class="day-head">Wed, Jul 29 <span class="count">· 3 trades</span>
        <span class="total pnl-up">+$1,087.50</span></div>
      ${day1.map(trade).join('')}
    </div>

    <div class="daygroup">
      <div class="day-head">Tue, Jul 28 <span class="count">· 2 trades</span>
        <span class="total pnl-down">-$310.00</span></div>
      ${day2.map(trade).join('')}
    </div>

    <div class="daygroup">
      <div class="day-head">Mon, Jul 27 <span class="count">· 3 trades</span>
        <span class="total pnl-up">+$212.32</span></div>
      ${day3.map(trade).join('')}
    </div>
  </main>`
}

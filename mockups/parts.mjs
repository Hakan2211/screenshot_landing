import { T } from './theme.mjs'

export const statCard = ({ label, value, cls = '', delta, sub }) => `
  <div class="card stat">
    <div class="stat-label">${label}</div>
    <div class="stat-value ${cls}">${value}</div>
    ${delta ? `<div class="stat-delta ${delta.startsWith('-') ? 'pnl-down' : 'pnl-up'}">${delta}</div>` : ''}
    ${sub ? `<div class="stat-sub">${sub}</div>` : ''}
  </div>`

export const cardHead = (title, right = '') =>
  `<div class="card-head"><div class="card-title">${title}</div>${right ? `<div class="card-head-right">${right}</div>` : ''}</div>`

export const pills = (items, activeIdx, { brand = false } = {}) =>
  `<div class="pills">${items
    .map(
      (p, i) =>
        `<span class="pill${i === activeIdx ? ' active' : ''}${brand ? ' brand' : ''}">${p}</span>`,
    )
    .join('')}</div>`

export const STAT_CSS = `
.stat{padding:13px 15px;flex:1;min-width:0}
.stat-label{font-size:11px;font-weight:600;color:${T.faint};text-transform:uppercase;letter-spacing:.06em}
.stat-value{font-size:22px;font-weight:700;letter-spacing:-.02em;margin-top:3px;font-variant-numeric:tabular-nums;white-space:nowrap}
.stat-delta{font-size:11.5px;font-weight:600;margin-top:1px}
.stat-sub{font-size:11.5px;color:${T.muted};margin-top:1px}
.card-head{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.card-head-right{margin-left:auto;display:flex;align-items:center;gap:8px}
.row{display:flex;gap:12px}
.grow{flex:1;min-width:0}
`

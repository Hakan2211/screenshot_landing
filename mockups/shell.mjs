import { T } from './theme.mjs'

const NAV = [
  {
    group: 'Capture',
    items: [
      { id: 'inbox', label: 'Inbox', icon: 'inbox' },
      { id: 'import', label: 'Import', icon: 'import' },
    ],
  },
  {
    group: 'Log',
    items: [
      { id: 'journal', label: 'Journal', icon: 'book' },
      { id: 'trades', label: 'Trades', icon: 'table' },
      { id: 'calendar', label: 'Calendar', icon: 'calendar' },
      { id: 'bundles', label: 'Bundles', icon: 'layers' },
    ],
  },
  {
    group: 'Analyze',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
      { id: 'reports', label: 'Reports', icon: 'doc' },
      { id: 'review', label: 'Review', icon: 'check' },
      { id: 'chat', label: 'AI Chat', icon: 'chat' },
    ],
  },
  {
    group: 'Plan',
    items: [
      { id: 'rules', label: 'Rules & Goals', icon: 'target' },
      { id: 'ideas', label: 'Ideas', icon: 'bulb' },
      { id: 'watchlists', label: 'Watchlists', icon: 'eye' },
      { id: 'themes', label: 'Themes', icon: 'tag' },
    ],
  },
]

const P = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`

const ICONS = {
  inbox: P('<path d="M4 13h4l2 3h4l2-3h4"/><path d="M5 6h14l2 7v5H3v-5z"/>'),
  import: P('<path d="M12 4v10m0 0 4-4m-4 4-4-4"/><path d="M4 17v3h16v-3"/>'),
  book: P('<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h5M9 12h5"/>'),
  table: P('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M10 10v9"/>'),
  calendar: P(
    '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  ),
  layers: P('<path d="m12 4 8 4-8 4-8-4z"/><path d="m4 13 8 4 8-4"/>'),
  chart: P('<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>'),
  doc: P('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
  check: P('<circle cx="12" cy="12" r="8"/><path d="m9 12 2 2 4-4"/>'),
  chat: P('<path d="M20 15a3 3 0 0 1-3 3H9l-4 3v-3a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z"/>'),
  target: P('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'),
  bulb: P('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z"/>'),
  eye: P('<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>'),
  tag: P('<path d="M4 12V5h7l9 9-7 7z"/><circle cx="8" cy="9" r="1.3"/>'),
  settings: P('<circle cx="12" cy="12" r="3"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8-1.4 1.4m-10 10-1.4 1.4"/>'),
}

export function sidebar(activeId, { badges = {} } = {}) {
  const groups = NAV.map(
    (g) => `
    <div class="nav-group">
      <div class="nav-group-label">${g.group}</div>
      ${g.items
        .map((it) => {
          const badge = badges[it.id]
          return `<div class="nav-item${it.id === activeId ? ' active' : ''}">
            <span class="nav-ico">${ICONS[it.icon]}</span>
            <span class="nav-label">${it.label}</span>
            ${badge ? `<span class="nav-badge">${badge}</span>` : ''}
          </div>`
        })
        .join('')}
    </div>`,
  ).join('')

  return `<aside class="sidebar">
    <div class="brand">
      <span class="brand-mark">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round">
          <path d="M9 5v14M9 8H7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2M15 3v18M15 6h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2"/>
        </svg>
      </span>
      <span class="brand-name">ChartLog</span>
    </div>
    <div class="nav-scroll">${groups}</div>
    <div class="nav-item settings">
      <span class="nav-ico">${ICONS.settings}</span>
      <span class="nav-label">Settings</span>
    </div>
  </aside>`
}

export const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{
  width:1600px;height:1000px;overflow:hidden;
  background:${T.bg};color:${T.ink};
  font-family:"Segoe UI",Inter,system-ui,sans-serif;
  font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;
  display:flex;
}
svg{display:block}

/* ---------- sidebar ---------- */
.sidebar{
  width:260px;flex:none;height:1000px;background:${T.bg2};
  border-right:1px solid ${T.line};display:flex;flex-direction:column;padding:18px 12px;
}
.brand{display:flex;align-items:center;gap:10px;padding:4px 8px 20px}
.brand-mark{width:30px;height:30px;border-radius:8px;background:${T.brand};display:grid;place-items:center}
.brand-mark svg{width:17px;height:17px}
.brand-name{font-size:16px;font-weight:700;letter-spacing:-.01em}
.nav-scroll{flex:1;display:flex;flex-direction:column;gap:16px}
.nav-group-label{
  font-size:10.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;
  color:${T.faint};padding:0 10px 6px;
}
.nav-item{
  display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:8px;
  color:${T.muted};font-size:13.5px;font-weight:500;
}
.nav-item.active{background:rgba(5,150,105,.16);color:${T.profit};font-weight:600}
.nav-ico{width:17px;height:17px;flex:none}
.nav-ico svg{width:17px;height:17px}
.nav-label{flex:1}
.nav-badge{
  background:${T.brand};color:#fff;font-size:11px;font-weight:700;
  padding:1px 7px;border-radius:99px;
}
.settings{margin-top:auto}

/* ---------- page ---------- */
.page{flex:1;height:1000px;padding:26px 30px;display:flex;flex-direction:column;gap:18px;overflow:hidden}
.page-head{display:flex;align-items:flex-start;gap:16px}
.page-title{font-size:24px;font-weight:700;letter-spacing:-.02em;line-height:1.2}
.page-sub{color:${T.muted};font-size:13px;margin-top:2px}
.head-right{margin-left:auto;display:flex;align-items:center;gap:10px}

/* ---------- atoms ---------- */
.card{background:${T.card};border:1px solid ${T.line};border-radius:12px;padding:16px}
.card-title{font-size:13.5px;font-weight:650;color:${T.dim}}
.btn{
  display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:8px;
  font-size:13px;font-weight:600;border:1px solid ${T.line};color:${T.dim};background:${T.card};
}
.btn.primary{background:${T.brand};border-color:${T.brand};color:#fff}
.btn.ghost{background:transparent}
.pills{display:flex;gap:6px;background:${T.bg2};border:1px solid ${T.line};border-radius:9px;padding:3px}
.pill{padding:5px 13px;border-radius:7px;font-size:12.5px;font-weight:600;color:${T.muted}}
.pill.active{background:${T.card2};color:${T.ink}}
.pill.brand.active{background:rgba(5,150,105,.18);color:${T.profit}}
.chip{
  display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:6px;
  font-size:11.5px;font-weight:600;background:${T.card2};color:${T.muted};border:1px solid ${T.line};
}
.chip.brand{background:rgba(5,150,105,.16);border-color:rgba(5,150,105,.4);color:${T.profit}}
.chip.dashed{border-style:dashed;background:transparent}
.pnl-up{color:${T.profit}}
.pnl-down{color:${T.loss}}
.muted{color:${T.muted}}
.faint{color:${T.faint}}
.mono{font-variant-numeric:tabular-nums}

/* ---------- tables ---------- */
table{width:100%;border-collapse:collapse;font-size:12.5px}
th{
  text-align:left;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;
  color:${T.faint};padding:0 10px 8px;border-bottom:1px solid ${T.line};
}
td{padding:8px 10px;border-bottom:1px solid rgba(34,49,78,.55);color:${T.dim};font-variant-numeric:tabular-nums}
tr:last-child td{border-bottom:none}
.num{text-align:right}
`

export function doc(bodyHtml, extraCss = '') {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}${extraCss}</style></head><body>${bodyHtml}</body></html>`
}

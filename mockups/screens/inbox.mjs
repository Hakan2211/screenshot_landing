import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { candleChart } from '../charts.mjs'

export const id = 'inbox'

export const css = `
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex:1;min-height:0}
.thumb{
  background:${T.card};border:1px solid ${T.line};border-radius:11px;overflow:hidden;
  display:flex;flex-direction:column;position:relative;
}
.thumb.sel{border-color:${T.brand};box-shadow:0 0 0 1px ${T.brand}}
.thumb-img{flex:1;min-height:0;position:relative}
.thumb-img svg{width:100%;height:100%}
.thumb-foot{
  display:flex;align-items:center;gap:6px;padding:8px 10px;border-top:1px solid ${T.line};
  font-size:11.5px;color:${T.muted};min-height:36px;
}
.thumb-time{margin-left:auto;font-size:10.5px;color:${T.faint}}
.overlay{position:absolute;left:9px;top:9px;display:flex;gap:6px;flex-wrap:wrap;max-width:88%}
.check{
  position:absolute;right:9px;top:9px;width:19px;height:19px;border-radius:50%;
  background:${T.brand};display:grid;place-items:center;
}
.check svg{width:12px;height:12px}
.ai-chip{
  display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:6px;font-size:11px;
  font-weight:600;background:rgba(5,150,105,.9);color:#fff;
}
.tick-chip{
  display:inline-flex;padding:2px 8px;border-radius:6px;font-size:11.5px;font-weight:700;
  background:rgba(5,150,105,.92);color:#fff;letter-spacing:.02em;
}
.dash-chip{
  display:inline-flex;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;
  border:1px dashed ${T.line2};color:${T.muted};background:rgba(11,17,32,.7);
}
`

const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L19 7"/></svg>`

const shots = [
  { seed: 11, shape: 'pop', ticker: 'SOUN', ai: '✨ SOUN long 5.10→5.85 · 5m', time: '09:41', sel: true },
  { seed: 23, shape: 'trend', ticker: 'NVDA', time: '09:52' },
  { seed: 37, shape: 'chop', dash: true, time: '10:04' },
  { seed: 41, shape: 'spike', ticker: 'TSLA', time: '10:18' },
  { seed: 59, shape: 'fade', ai: '✨ GME short 24.10→22.60 · 2m', time: '10:33' },
  { seed: 67, shape: 'vshape', ticker: 'AMC', time: '11:07' },
  { seed: 73, shape: 'trend', dash: true, time: '11:24' },
  { seed: 89, shape: 'chop', ticker: 'RIVN', time: '13:02' },
]

export function render() {
  const cards = shots
    .map(
      (s) => `
    <div class="thumb${s.sel ? ' sel' : ''}">
      <div class="thumb-img">
        ${candleChart(s.seed, 305, 390, { n: 48, shape: s.shape })}
        <div class="overlay">
          ${s.ticker ? `<span class="tick-chip">${s.ticker}</span>` : ''}
          ${s.ai ? `<span class="ai-chip">${s.ai}</span>` : ''}
          ${s.dash ? `<span class="dash-chip">🏷 ticker</span>` : ''}
        </div>
        ${s.sel ? `<span class="check">${CHECK}</span>` : ''}
      </div>
      <div class="thumb-foot">
        <span>${s.ticker ? s.ticker : 'Untagged'}</span>
        <span class="thumb-time">Jul 29 · ${s.time}</span>
      </div>
    </div>`,
    )
    .join('')

  return `${sidebar('inbox', { badges: { inbox: 8 } })}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Inbox</div>
        <div class="page-sub">Untagged captures · 8 waiting</div>
      </div>
      <div class="head-right">
        <span class="btn">📋 Paste (Ctrl+V)</span>
        <span class="btn primary">✨ Analyze inbox (4)</span>
      </div>
    </div>
    <div class="grid">${cards}</div>
  </main>`
}

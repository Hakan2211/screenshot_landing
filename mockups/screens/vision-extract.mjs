import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { candleChart } from '../charts.mjs'

export const id = 'vision-extract'

export const css = `
.page{position:relative}
.dim{filter:blur(1.5px);opacity:.4;pointer-events:none}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex:1;min-height:0}
.thumb{background:${T.card};border:1px solid ${T.line};border-radius:11px;overflow:hidden}
.thumb svg{width:100%;height:100%}
.scrim{position:absolute;inset:0;background:rgba(6,11,22,.62)}
.modal{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:940px;background:${T.card};border:1px solid ${T.line2};border-radius:16px;
  box-shadow:0 40px 90px rgba(0,0,0,.6);overflow:hidden;
}
.m-head{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid ${T.line}}
.m-title{font-size:16px;font-weight:700}
.m-body{display:flex;gap:20px;padding:20px}
.m-shot{width:392px;flex:none;border:1px solid ${T.line};border-radius:10px;overflow:hidden;height:262px}
.m-shot svg{width:100%;height:100%}
.fields{flex:1;display:flex;flex-direction:column;gap:0}
.field{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(34,49,78,.6)}
.field .k{width:98px;font-size:12px;font-weight:600;color:${T.faint};text-transform:uppercase;letter-spacing:.05em}
.field .v{font-size:15px;font-weight:650;font-variant-numeric:tabular-nums}
.conf{margin-top:14px}
.conf-row{display:flex;align-items:center;gap:10px;font-size:12px;color:${T.muted};margin-bottom:6px}
.conf-bar{height:6px;background:${T.card2};border-radius:99px;overflow:hidden}
.conf-fill{width:92%;height:100%;background:${T.brand};border-radius:99px}
.reason{margin-top:11px;font-size:12.5px;font-style:italic;color:${T.muted};line-height:1.55}
.m-foot{display:flex;align-items:center;gap:10px;padding:14px 20px;border-top:1px solid ${T.line};background:${T.bg2}}
`

const F = [
  ['Ticker', 'SOUN', ''],
  ['Side', '<span class="chip">Long</span>', ''],
  ['Entry', '5.10', ''],
  ['Exit', '5.85', ''],
  ['Size', '1,000 shs', ''],
  ['Timeframe', '5m', ''],
]

export function render() {
  const thumbs = [11, 23, 37, 41, 59, 67, 73, 89]
    .map(
      (s, i) =>
        `<div class="thumb">${candleChart(s, 305, 390, { n: 48, shape: ['pop', 'trend', 'chop', 'spike', 'fade', 'vshape', 'trend', 'chop'][i] })}</div>`,
    )
    .join('')

  return `${sidebar('inbox', { badges: { inbox: 8 } })}
  <main class="page">
    <div class="dim">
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
      <div class="grid" style="margin-top:18px">${thumbs}</div>
    </div>

    <div class="scrim"></div>

    <div class="modal">
      <div class="m-head">
        <span style="font-size:17px">✨</span>
        <span class="m-title">AI read this chart</span>
        <span class="chip" style="margin-left:auto">gemma-4-27b · local</span>
      </div>
      <div class="m-body">
        <div class="m-shot">${candleChart(11, 392, 262, { n: 52, shape: 'pop' })}</div>
        <div class="fields">
          ${F.map(([k, v]) => `<div class="field"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('')}
          <div class="conf">
            <div class="conf-row"><span>Confidence</span><b style="color:${T.profit};margin-left:auto">92%</b></div>
            <div class="conf-bar"><div class="conf-fill"></div></div>
            <div class="reason">Clear 5-minute candles with a morning gap and a first-pullback entry near 5.10; exit marked at the 5.85 high before the fade. Size read from the order panel.</div>
          </div>
        </div>
      </div>
      <div class="m-foot">
        <span class="btn ghost">Dismiss</span>
        <span class="btn">↻ Re-analyze</span>
        <span style="margin-left:auto;display:flex;gap:10px">
          <span class="btn">Accept tags</span>
          <span class="btn primary">Create trade</span>
        </span>
      </div>
    </div>
  </main>`
}

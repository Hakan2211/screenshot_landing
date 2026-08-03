import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { pills } from '../parts.mjs'
import { candleChart } from '../charts.mjs'

export const id = 'flashcards'

export const css = `
.stage{flex:1;display:flex;justify-content:center;align-items:stretch;min-height:0}
.card-fc{
  width:1000px;background:${T.card};border:1px solid ${T.line};border-radius:15px;
  display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.35);
}
.fc-chart{flex:1;min-height:0;border-bottom:1px solid ${T.line};position:relative}
.fc-chart svg{width:100%;height:100%}
.tf{position:absolute;left:14px;top:12px;display:flex;gap:6px}
.q{padding:16px 26px 14px;font-size:16px;font-weight:650;color:${T.ink};text-align:center}
.q small{display:block;font-size:12.5px;color:${T.muted};font-weight:500;margin-top:3px}
.facts{display:flex;gap:0;padding:0 26px 16px}
.fact{flex:1;text-align:center;padding:0 10px;border-right:1px solid ${T.line}}
.fact:last-child{border-right:none}
.fact .k{font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${T.faint}}
.fact .v{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;letter-spacing:-.01em;margin-top:2px}
.note{
  margin:0 26px 18px;padding:11px 14px;background:${T.bg2};border:1px solid ${T.line};
  border-radius:9px;font-size:13px;color:${T.dim};line-height:1.6;
}
.note b{color:${T.ink}}
.grades{display:flex;gap:10px;padding:0 26px 20px;margin-top:auto}
.grade{
  flex:1;text-align:center;padding:11px;border-radius:10px;font-size:14px;font-weight:700;
  border:1px solid ${T.line};color:${T.dim};
}
.grade small{display:block;font-size:11px;font-weight:500;color:${T.faint};margin-top:1px}
.grade.again{border-color:rgba(251,191,36,.5);color:${T.amber}}
.grade.easy{background:${T.brand};border-color:${T.brand};color:#fff}
.grade.easy small{color:rgba(255,255,255,.7)}
`

export function render() {
  return `${sidebar('review')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Review</div>
        <div class="page-sub">Chart first. What happened next?</div>
      </div>
      <div class="head-right">
        ${pills(['Weekly review', 'Flashcards', 'AI reviews'], 1, { brand: true })}
        <span class="chip brand">12 due today</span>
      </div>
    </div>

    <div class="stage">
      <div class="card-fc">
        <div class="fc-chart">
          ${candleChart(11, 1000, 600, { n: 78, shape: 'pop' })}
          <div class="tf">
            <span class="chip">SOUN</span>
            <span class="chip">5m</span>
            <span class="chip">Jul 29, 2026</span>
          </div>
        </div>

        <div class="q">
          What happened next? How did you manage it?
          <small>Answer out loud, then reveal. Grading trains what you'll actually recall at 9:31.</small>
        </div>

        <div class="facts">
          <div class="fact"><div class="k">Net P&L</div><div class="v pnl-up">+$750.00</div></div>
          <div class="fact"><div class="k">R multiple</div><div class="v">1.9R</div></div>
          <div class="fact"><div class="k">Side</div><div class="v">Long</div></div>
          <div class="fact"><div class="k">Cycle</div><div class="v">Hot</div></div>
          <div class="fact"><div class="k">Setup</div><div class="v" style="font-size:16px">Gap &amp; Go</div></div>
        </div>

        <div class="note">
          <b>Your note:</b> Waited for the first pullback into the rising 9-EMA instead of chasing the 5.30 break. Added nothing, took half at 5.60 and trailed the rest to 5.85 when volume dried up. This is the version of the setup that works. The chase version is what loses.
        </div>

        <div class="grades">
          <span class="grade again">Again<small>&lt; 1 day</small></span>
          <span class="grade">Good<small>4 days</small></span>
          <span class="grade easy">Easy<small>12 days</small></span>
        </div>
      </div>
    </div>
  </main>`
}

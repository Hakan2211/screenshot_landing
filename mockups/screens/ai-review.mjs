import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { pills } from '../parts.mjs'

export const id = 'ai-review'

export const css = `
.split{display:flex;gap:16px;flex:1;min-height:0}
.hist{
  width:248px;flex:none;background:${T.card};border:1px solid ${T.line};border-radius:12px;
  padding:12px;display:flex;flex-direction:column;gap:5px;
}
.hist-label{
  font-size:10.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;
  color:${T.faint};padding:4px 10px 8px;
}
.h-item{padding:9px 10px;border-radius:8px;font-size:13px;color:${T.muted}}
.h-item.active{background:${T.card2};color:${T.ink};font-weight:600}
.h-item small{display:block;font-size:11px;color:${T.faint};font-weight:500;margin-top:1px}
.doc{
  flex:1;background:${T.card};border:1px solid ${T.line};border-radius:12px;
  display:flex;flex-direction:column;min-width:0;
}
.doc-bar{display:flex;align-items:center;gap:10px;padding:13px 20px;border-bottom:1px solid ${T.line}}
.date{
  padding:6px 12px;background:${T.bg2};border:1px solid ${T.line};border-radius:8px;
  font-size:13px;color:${T.dim};
}
/* cap the measure — long marketing-width lines are hard to read */
.md{padding:20px 28px;overflow:hidden;flex:1;max-width:880px}
.wk{display:flex;gap:0;margin:0 28px 18px;border:1px solid ${T.line};border-radius:10px;background:${T.bg2}}
.wk div{flex:1;padding:10px 16px;border-right:1px solid ${T.line}}
.wk div:last-child{border-right:none}
.wk .k{font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${T.faint}}
.wk .v{font-size:16px;font-weight:750;font-variant-numeric:tabular-nums;margin-top:1px}
.md h3{
  font-size:15px;font-weight:750;color:${T.ink};margin:0 0 8px;
  display:flex;align-items:center;gap:8px;
}
.md h3::before{content:'';width:3px;height:15px;border-radius:2px;background:${T.brand}}
.md ul{list-style:none;margin:0 0 18px;padding:0 0 0 11px}
.md li{
  font-size:13.5px;color:${T.dim};line-height:1.6;padding-left:15px;position:relative;margin-bottom:5px;
}
.md li::before{content:'–';position:absolute;left:0;color:${T.faint}}
.md li b{color:${T.ink}}
.meta{
  display:flex;align-items:center;gap:10px;padding:12px 20px;border-top:1px solid ${T.line};
  margin-top:auto;font-size:12px;color:${T.faint};
}
`

export function render() {
  return `${sidebar('review')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Review</div>
        <div class="page-sub">Turn last week into next week's plan</div>
      </div>
      <div class="head-right">
        ${pills(['Weekly review', 'Flashcards', 'AI reviews'], 2, { brand: true })}
      </div>
    </div>

    <div class="split">
      <div class="hist">
        <div class="hist-label">Saved reviews</div>
        <div class="h-item active">Week of Jul 21<small>Weekly · 18 trades</small></div>
        <div class="h-item">Jul 24 daily<small>Daily · 4 trades</small></div>
        <div class="h-item">Morning digest · Jul 25<small>Digest</small></div>
        <div class="h-item">Week of Jul 14<small>Weekly · 22 trades</small></div>
        <div class="h-item">Jul 17 daily<small>Daily · 3 trades</small></div>
        <div class="h-item">Week of Jul 7<small>Weekly · 19 trades</small></div>
      </div>

      <div class="doc">
        <div class="doc-bar">
          ${pills(['Daily', 'Weekly', 'Morning digest'], 1, { brand: true })}
          <span class="date">Jul 21 – Jul 25, 2026</span>
          <span class="chip" style="margin-left:auto">18 trades · +$3,104.20</span>
        </div>

        <div class="wk" style="margin-top:18px">
          <div><div class="k">Net P&L</div><div class="v pnl-up">+$3,104.20</div></div>
          <div><div class="k">Trades</div><div class="v">18</div></div>
          <div><div class="k">Win rate</div><div class="v">72.2%</div></div>
          <div><div class="k">Avg R</div><div class="v">1.4R</div></div>
          <div><div class="k">Rule adherence</div><div class="v">14 / 18</div></div>
          <div><div class="k">Best day</div><div class="v pnl-up">Tue +$1,840</div></div>
        </div>

        <div class="md">
          <h3>What worked</h3>
          <ul>
            <li><b>Gap &amp; Go before 10:00</b> did the heavy lifting again: 7 trades, 6 winners, <b class="pnl-up">+$3,860</b>. Every one had a first-pullback entry rather than a breakout chase.</li>
            <li>You sized up correctly on the two highest-conviction setups (SOUN, NVDA) and both hit 1.9R+.</li>
            <li>Stops were honored on all four losers. Max single loss was <b>-$340</b>, well inside your risk unit.</li>
          </ul>

          <h3>What broke</h3>
          <ul>
            <li><b>Midday fades</b> continue to bleed: 5 trades, 1 winner, <b class="pnl-down">-$1,180</b>. Four of the five are tagged "Chased entry".</li>
            <li>Thursday you took 6 trades after already being green $1,100, and three of them gave back <b class="pnl-down">-$690</b>.</li>
            <li>Two of the week's four losers were entered in the last 15 minutes of the session, a window you have never been profitable in.</li>
          </ul>

          <h3>Rule adherence</h3>
          <ul>
            <li>Rules followed on 14 of 18 trades → <b class="pnl-up">+$4,284</b>. Rules broken on 4 → <b class="pnl-down">-$1,180</b>.</li>
            <li>The rule you broke every time was <b>"Max 3 trades before 10:00"</b>, the only one under 90% adherence.</li>
          </ul>

          <h3>One focus for next week</h3>
          <ul>
            <li><b>No new positions between 12:00 and 14:00.</b> Nothing else needs to change; midday is the only window that has been negative for six straight weeks.</li>
            <li>Add it as a hard rule rather than an intention. You already keep 5 of 6 rules above 90%, so the mechanism works when the rule exists.</li>
            <li>Everything else stays as-is. The opening playbook is working and does not need adjusting.</li>
          </ul>
        </div>

        <div class="meta">
          Generated by gemma-4-27b · local · updated Jul 27, 2026
          <span style="margin-left:auto;display:flex;gap:8px">
            <span class="btn ghost">Edit</span>
            <span class="btn ghost">↻ Regenerate</span>
            <span class="btn ghost">Delete</span>
          </span>
        </div>
      </div>
    </div>
  </main>`
}

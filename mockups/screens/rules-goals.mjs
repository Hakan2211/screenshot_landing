import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { progress } from '../charts.mjs'

export const id = 'rules-goals'

export const css = `
.cols{display:flex;gap:14px;flex:1;min-height:0}
.col{flex:1;display:flex;flex-direction:column;gap:14px;min-width:0}
.sec{background:${T.card};border:1px solid ${T.line};border-radius:12px;padding:17px 18px}
.sec-head{display:flex;align-items:center;gap:11px;margin-bottom:14px}
.sec-ico{
  width:32px;height:32px;border-radius:9px;background:rgba(5,150,105,.15);
  display:grid;place-items:center;font-size:15px;flex:none;
}
.sec-t{font-size:15px;font-weight:700}
.sec-s{font-size:11.5px;color:${T.muted}}
.rule{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(34,49,78,.55)}
.rule:last-of-type{border-bottom:none}
.rule-t{flex:1;font-size:13.5px;color:${T.dim}}
.rule-n{font-size:11.5px;color:${T.faint};font-variant-numeric:tabular-nums}
.toggle{width:34px;height:19px;border-radius:99px;background:${T.brand};position:relative;flex:none}
.toggle.off{background:${T.card2};border:1px solid ${T.line2}}
.toggle::after{
  content:'';position:absolute;top:2.5px;right:2.5px;width:14px;height:14px;border-radius:50%;background:#fff;
}
.toggle.off::after{right:auto;left:2.5px;background:${T.faint}}
.add{
  display:flex;align-items:center;gap:9px;margin-top:12px;padding:9px 12px;border-radius:8px;
  border:1px dashed ${T.line2};color:${T.faint};font-size:13px;
}
.goal{padding:11px 0;border-bottom:1px solid rgba(34,49,78,.55)}
.goal:last-child{border-bottom:none}
.goal-top{display:flex;align-items:baseline;gap:10px;margin-bottom:7px}
.goal-t{font-size:13.5px;color:${T.dim};font-weight:600}
.goal-v{margin-left:auto;font-size:13px;font-variant-numeric:tabular-nums;font-weight:650}
.mistakes{display:flex;flex-direction:column;gap:0}
.mrow{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(34,49,78,.55)}
.mrow:last-child{border-bottom:none}
.mrow .n{flex:1;font-size:13.5px;color:${T.dim}}
.mrow .c{font-size:12px;color:${T.faint};font-variant-numeric:tabular-nums;width:52px;text-align:right}
.mrow .cost{font-size:13.5px;font-weight:700;font-variant-numeric:tabular-nums;width:88px;text-align:right}
`

const rules = [
  ['Wait for the first pullback, never chase the breakout', '96% · 206/214', true],
  ['Max 3 trades before 10:00', '78% · 167/214', true],
  ['Never add to a loser', '99% · 212/214', true],
  ['Hard stop set before the fill confirms', '94% · 201/214', true],
  ['Stop trading after 2 consecutive losses', '71% · 152/214', true],
  ['No new positions between 12:00 and 14:00', 'new rule', false],
]

const goals = [
  ['Daily P&L ≥ $500', 74, '$372 today', T.brand],
  ['Weekly trades ≤ 15', 60, '9 of 15 this week', T.brand],
  ['Monthly P&L ≥ $6,000', 100, '$8,420 · hit', T.brand],
  ['Win rate ≥ 60%', 96, '61.4% · rolling 30d', T.brand],
  ['Journal every trade same day', 88, '188 of 214', T.amber],
]

const mistakes = [
  ['Chased entry', 12, -2140],
  ['Oversized', 5, -1180],
  ['No stop', 3, -890],
  ['Revenge trade', 3, -640],
  ['Held through news', 2, -310],
  ['Traded the midday chop', 9, -1420],
  ['Moved my stop', 4, -720],
  ['Cut winner early', 8, 0],
]

/** Followed vs broken P&L for each rule — the "does this rule pay?" table. */
const rulePerf = [
  ['Wait for the first pullback', 206, 8, 18240, -1120],
  ['Max 3 trades before 10:00', 167, 47, 11480, -640],
  ['Never add to a loser', 212, 2, 12610, -410],
  ['Hard stop before fill confirms', 201, 13, 13920, -880],
  ['Stop after 2 consecutive losses', 152, 62, 9340, -1230],
]

export function render() {
  return `${sidebar('rules')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Rules &amp; Goals</div>
        <div class="page-sub">Does following your own process actually pay?</div>
      </div>
      <div class="head-right">
        <span class="chip brand">Followed +$24,100</span>
        <span class="chip">Broken -$1,830</span>
      </div>
    </div>

    <div class="cols">
      <div class="col">
        <div class="sec">
          <div class="sec-head">
            <span class="sec-ico">📋</span>
            <span><div class="sec-t">Trading rules</div><div class="sec-s">6 active · adherence tracked per trade</div></span>
          </div>
          ${rules
            .map(
              ([t, n, on]) => `
            <div class="rule">
              <span class="toggle${on ? '' : ' off'}"></span>
              <span class="rule-t">${t}</span>
              <span class="rule-n">${n}</span>
            </div>`,
            )
            .join('')}
          <div class="add">＋ Add rule…</div>
        </div>

        <div class="sec" style="flex:1">
          <div class="sec-head">
            <span class="sec-ico">📊</span>
            <span><div class="sec-t">Does the rule pay?</div><div class="sec-s">Net P&L when each rule was followed vs broken</div></span>
          </div>
          <table>
            <thead><tr>
              <th>Rule</th><th class="num">Kept</th><th class="num">Broke</th>
              <th class="num">Followed</th><th class="num">Broken</th>
            </tr></thead>
            <tbody>
              ${rulePerf
                .map(
                  ([r, kept, broke, good, bad]) => `
                <tr>
                  <td style="color:${T.ink}">${r}</td>
                  <td class="num">${kept}</td>
                  <td class="num faint">${broke}</td>
                  <td class="num pnl-up" style="font-weight:700">+$${good.toLocaleString('en-US')}</td>
                  <td class="num pnl-down" style="font-weight:700">-$${Math.abs(bad).toLocaleString('en-US')}</td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="col">
        <div class="sec">
          <div class="sec-head">
            <span class="sec-ico">🎯</span>
            <span><div class="sec-t">Goals</div><div class="sec-s">Daily, weekly and monthly targets</div></span>
          </div>
          ${goals
            .map(
              ([t, pct, v, col]) => `
            <div class="goal">
              <div class="goal-top">
                <span class="goal-t">${t}</span>
                <span class="goal-v ${pct >= 100 ? 'pnl-up' : ''}">${v}</span>
              </div>
              ${progress(pct, { color: col })}
            </div>`,
            )
            .join('')}
        </div>

        <div class="sec" style="flex:1">
          <div class="sec-head">
            <span class="sec-ico">⚠️</span>
            <span><div class="sec-t">Mistake types</div><div class="sec-s">What each one has cost you this year</div></span>
          </div>
          <div class="mistakes">
            ${mistakes
              .map(
                ([n, c, cost]) => `
              <div class="mrow">
                <span class="chip">${n}</span>
                <span class="n"></span>
                <span class="c">× ${c}</span>
                <span class="cost ${cost < 0 ? 'pnl-down' : 'faint'}">${cost < 0 ? `-$${Math.abs(cost).toLocaleString('en-US')}` : '–'}</span>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  </main>`
}

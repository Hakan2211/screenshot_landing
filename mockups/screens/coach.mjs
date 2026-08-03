import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'
import { cardHead, pills, STAT_CSS } from '../parts.mjs'

export const id = 'coach'

export const css =
  STAT_CSS +
  `
.insights{display:grid;grid-template-columns:repeat(4,1fr);gap:13px}
.ins{background:${T.card};border:1px solid ${T.line};border-radius:12px;padding:16px 17px}
.ins-top{display:flex;align-items:center;gap:10px;margin-bottom:11px}
.ins-ico{
  width:34px;height:34px;border-radius:10px;background:rgba(5,150,105,.15);
  display:grid;place-items:center;font-size:16px;flex:none;
}
.ins-k{display:block;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.faint};line-height:1.3}
.ins-t{display:block;font-size:14px;font-weight:650;color:${T.ink};line-height:1.25}
.ins-v{font-size:24px;font-weight:750;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.ins-s{font-size:12px;color:${T.muted};margin-top:3px;line-height:1.45}
.coach{display:flex;flex-direction:column}
.scorecard{flex:1;display:flex;flex-direction:column;min-height:0}
.coach-body{display:flex;gap:26px;padding-top:4px}
.coach-col{flex:1}
.coach-col h4{
  font-size:13.5px;font-weight:700;color:${T.ink};margin-bottom:8px;
  display:flex;align-items:center;gap:8px;
}
.coach-col h4::before{content:'';width:3px;height:14px;border-radius:2px;background:${T.brand}}
.coach-col p{font-size:13.5px;color:${T.dim};line-height:1.68;margin-bottom:10px}
.coach-col b{color:${T.ink}}
.coach-foot{
  display:flex;align-items:center;gap:10px;margin-top:auto;padding-top:14px;
  border-top:1px solid ${T.line};font-size:12px;color:${T.faint};
}
.patterns{margin-top:20px;padding-top:18px;border-top:1px solid ${T.line}}
.patterns h4{
  font-size:13.5px;font-weight:700;color:${T.ink};margin-bottom:12px;
  display:flex;align-items:center;gap:8px;
}
.patterns h4::before{content:'';width:3px;height:14px;border-radius:2px;background:${T.brand}}
.pat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}
.pat{
  background:${T.bg2};border:1px solid ${T.line};border-radius:10px;padding:12px 14px;
}
.pat-top{display:flex;align-items:center;gap:9px;margin-bottom:5px}
.pat-q{font-size:12.5px;font-style:italic;color:${T.muted};line-height:1.5}
.pat-n{margin-left:auto;font-size:11.5px;color:${T.faint};font-variant-numeric:tabular-nums;flex:none}
`

const cards = [
  {
    icon: '📈', k: 'Edge', t: 'Long trades', v: '+$26,200', cls: 'pnl-up',
    s: '148 longs at a 66% win rate. Shorts are net flat across 66 trades.',
  },
  {
    icon: '🩸', k: 'Leak', t: 'Midday entries', v: '-$4,300', cls: 'pnl-down',
    s: '38 trades between 12:00 and 14:00, 38% win rate. Your only negative window.',
  },
  {
    icon: '✅', k: 'Process', t: 'Rules followed vs broken', v: '$24k vs -$1.8k', cls: '',
    s: '181 trades inside your rules earned $24,100. The 33 that broke them lost $1,830.',
  },
  {
    icon: '⚠️', k: 'Discipline', t: 'Over-traded days', v: '3 days', cls: '',
    s: 'Days with 6+ trades averaged -$210. Days with 1–4 averaged +$390.',
  },
]

export function render() {
  return `${sidebar('dashboard')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-sub">214 trades · Jan 2 – Jul 31, 2026</div>
      </div>
      <div class="head-right">
        ${pills(['Overview', 'Performance', 'Distribution', 'Discipline'], 0, { brand: true })}
      </div>
    </div>

    <div class="insights">
      ${cards
        .map(
          (c) => `
        <div class="ins">
          <div class="ins-top">
            <span class="ins-ico">${c.icon}</span>
            <span><span class="ins-k">${c.k}</span><span class="ins-t">${c.t}</span></span>
          </div>
          <div class="ins-v ${c.cls}">${c.v}</div>
          <div class="ins-s">${c.s}</div>
        </div>`,
        )
        .join('')}
    </div>

    <div class="card coach">
      ${cardHead(
        '<span style="display:flex;align-items:center;gap:8px"><span style="font-size:16px">✨</span> Coach</span>',
        '<span class="chip">reads your notes, not just your numbers</span>',
      )}
      <div class="coach-body">
        <div class="coach-col">
          <h4>Your edge</h4>
          <p>You make money doing one thing: buying the <b>first pullback</b> on a small-cap gapper in the first hour. Across 96 opening trades you're at a <b>71.9% win rate</b> and <b class="pnl-up">+$9,420</b>, and the notes on your best trades say almost the same sentence every time: "waited for the pullback, entered on the reclaim."</p>
          <p>When you size up on that setup it works: your ten largest positions this year are <b class="pnl-up">+$8,100</b> combined, so conviction and outcome are actually lining up.</p>
        </div>
        <div class="coach-col">
          <h4>What's costing you</h4>
          <p>Everything after 12:00. Midday is <b class="pnl-down">-$2,130</b> on 38 trades, and <b>14 of those carry your "Chased entry" tag</b> versus 6 of 96 at the open. Your own notes describe them as "nothing setting up, forced it", which reads like boredom, not a strategy problem.</p>
          <p>The second pattern is give-back: on the three days you took six or more trades, you were green early and finished <b class="pnl-down">-$630</b> on average.</p>
          <p>Neither of these is a skill gap. Both are decisions you make after the money is already on the table.</p>
        </div>
      </div>

      <div class="patterns">
        <h4>Patterns found in your own notes</h4>
        <div class="pat-grid">
          <div class="pat">
            <div class="pat-top"><span class="chip brand">Winners</span><span class="pat-n">41 notes</span></div>
            <div class="pat-q">"waited for the pullback" · "entered on the reclaim" · "let it come to me"</div>
          </div>
          <div class="pat">
            <div class="pat-top"><span class="chip">Losers</span><span class="pat-n">33 notes</span></div>
            <div class="pat-q">"forced it" · "nothing was setting up" · "wanted to get it back"</div>
          </div>
          <div class="pat">
            <div class="pat-top"><span class="chip">Best days</span><span class="pat-n">18 notes</span></div>
            <div class="pat-q">"stopped after the second win" · "closed the platform at 11"</div>
          </div>
        </div>
      </div>
      <div class="coach-foot">
        gemma-4-27b · local · analyzed 214 trades and 183 notes
        <span style="margin-left:auto"><span class="btn ghost">↻ Regenerate</span></span>
      </div>
    </div>

    <div class="card scorecard">
      ${cardHead('Setup scorecard', '<span class="chip">ranked by expectancy</span>')}
      <table>
        <thead><tr>
          <th>Setup</th><th class="num">Trades</th><th class="num">Win rate</th>
          <th class="num">Avg win</th><th class="num">Avg loss</th>
          <th class="num">Expectancy</th><th class="num">Net P&L</th>
        </tr></thead>
        <tbody>
          ${[
            ['Gap &amp; Go', 68, '72.1%', '$486', '-$164', '1.02R', 5940],
            ['ABCD', 45, '64.4%', '$421', '-$179', '0.74R', 3420],
            ['VWAP reclaim', 51, '60.8%', '$338', '-$186', '0.51R', 2180],
            ['Halt resume', 19, '52.6%', '$402', '-$241', '0.22R', 940],
            ['Fade', 31, '32.3%', '$254', '-$298', '-0.47R', -1630],
          ]
            .map(
              ([s, n, wr, aw, al, e, pnl]) => `
            <tr>
              <td><span class="chip${pnl > 0 ? ' brand' : ''}">${s}</span></td>
              <td class="num">${n}</td>
              <td class="num">${wr}</td>
              <td class="num pnl-up">${aw}</td>
              <td class="num pnl-down">${al}</td>
              <td class="num" style="font-weight:650">${e}</td>
              <td class="num ${pnl >= 0 ? 'pnl-up' : 'pnl-down'}" style="font-weight:700">${pnl >= 0 ? '+' : '-'}$${Math.abs(pnl).toLocaleString('en-US')}</td>
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </main>`
}

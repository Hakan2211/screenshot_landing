import { T } from '../theme.mjs'
import { sidebar } from '../shell.mjs'

export const id = 'ai-chat'

export const css = `
.split{display:flex;gap:16px;flex:1;min-height:0}
.convo{
  width:242px;flex:none;background:${T.card};border:1px solid ${T.line};border-radius:12px;
  padding:12px;display:flex;flex-direction:column;gap:6px;
}
.convo .new{
  display:flex;align-items:center;justify-content:center;gap:7px;padding:8px;border-radius:8px;
  background:rgba(5,150,105,.15);color:${T.profit};font-size:13px;font-weight:650;margin-bottom:6px;
}
.conv{padding:8px 10px;border-radius:8px;font-size:13px;color:${T.muted}}
.conv.active{background:${T.card2};color:${T.ink};font-weight:600}
.conv small{display:block;font-size:11px;color:${T.faint};font-weight:500;margin-top:1px}
.thread{
  flex:1;background:${T.card};border:1px solid ${T.line};border-radius:12px;
  display:flex;flex-direction:column;min-width:0;
}
/* justify-end = thread scrolled to the newest message, like a real chat */
.msgs{flex:1;padding:22px 26px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;overflow:hidden}
.user{
  align-self:flex-end;max-width:64%;background:rgba(5,150,105,.16);border:1px solid rgba(5,150,105,.34);
  color:${T.ink};padding:10px 15px;border-radius:13px 13px 4px 13px;font-size:14px;
}
.tools{display:flex;gap:8px;align-self:flex-start}
.tool{
  display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:7px;
  background:${T.bg2};border:1px solid ${T.line};font-size:11.5px;color:${T.muted};font-family:Consolas,monospace;
}
.tool svg{width:12px;height:12px}
.bot{align-self:flex-start;max-width:82%;font-size:14px;color:${T.dim};line-height:1.65}
.bot p{margin-bottom:11px}
.bot b{color:${T.ink}}
.bot table{margin:4px 0 12px;width:auto;min-width:430px}
.bot th{padding-bottom:6px}
.bot td{padding:6px 14px 6px 10px}
.takeaway{
  border-left:2px solid ${T.brand};padding-left:12px;color:${T.ink};font-size:13.5px;
}
.composer{
  display:flex;align-items:center;gap:10px;padding:13px 16px;border-top:1px solid ${T.line};
}
.input{
  flex:1;padding:10px 14px;background:${T.bg2};border:1px solid ${T.line};border-radius:9px;
  color:${T.faint};font-size:13.5px;
}
.send{
  width:36px;height:36px;border-radius:9px;background:${T.brand};display:grid;place-items:center;flex:none;
}
.send svg{width:17px;height:17px}
`

const WRENCH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14.7 6.3a4 4 0 0 1 5 5l-9 9-5-5z"/><path d="m18 8-2-2"/></svg>`
const SEND = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-6 16-2.5-6.5z"/></svg>`

export function render() {
  return `${sidebar('chat')}
  <main class="page">
    <div class="page-head">
      <div>
        <div class="page-title">AI Chat</div>
        <div class="page-sub">Ask your journal anything. It queries your real trades</div>
      </div>
      <div class="head-right"><span class="chip">gemma-4-27b · local</span></div>
    </div>

    <div class="split">
      <div class="convo">
        <div class="new">＋ New chat</div>
        <div class="conv active">Where's my edge?<small>2 minutes ago</small></div>
        <div class="conv">Friday review<small>Jul 31</small></div>
        <div class="conv">SOUN post-mortem<small>Jul 29</small></div>
        <div class="conv">Why am I oversizing?<small>Jul 24</small></div>
        <div class="conv">Compare June vs July<small>Jul 12</small></div>
      </div>

      <div class="thread">
        <div class="msgs">
          <div class="user">Where am I actually making money?</div>

          <div class="tools">
            <span class="tool">${WRENCH} get_stats</span>
            <span class="tool">${WRENCH} get_bucket · timeOfDay</span>
          </div>

          <div class="bot">
            <p>Almost all of it comes from the first hour. Your 214 trades break down like this by time of day:</p>
            <table>
              <thead><tr><th>Window</th><th class="num">Net P&L</th><th class="num">Win rate</th><th class="num">Trades</th></tr></thead>
              <tbody>
                <tr><td><b>Open 9:30–10:30</b></td><td class="num pnl-up" style="font-weight:700">+$9,420</td><td class="num">71.9%</td><td class="num">96</td></tr>
                <tr><td>Late morning</td><td class="num pnl-up">+$3,180</td><td class="num">61.4%</td><td class="num">44</td></tr>
                <tr><td><b>Midday 12:00–14:00</b></td><td class="num pnl-down" style="font-weight:700">-$2,130</td><td class="num">38.2%</td><td class="num">38</td></tr>
                <tr><td>Afternoon</td><td class="num pnl-up">+$1,490</td><td class="num">56.0%</td><td class="num">25</td></tr>
              </tbody>
            </table>
            <p>The open is carrying the account. Midday is the only negative window, and it's costing you roughly a fifth of what the open earns, at 38 trades for <b>-$2,130</b>.</p>
            <p class="takeaway">Takeaway: your edge is the 9:30–10:30 window. Cutting midday entries entirely would have added about <b>$2,130</b> to the year without touching anything that works.</p>
          </div>

          <div class="user">Which setups am I using midday?</div>

          <div class="tools">
            <span class="tool">${WRENCH} get_bucket · setup</span>
            <span class="tool">${WRENCH} search_trades · 12:00–14:00</span>
          </div>

          <div class="bot">
            <p>Mostly <b>Fade</b>: 21 of the 38 midday trades, and it's your worst setup overall at <span class="pnl-down"><b>-$1,630</b></span> on a 33% win rate. The other 17 are VWAP reclaims that roughly break even.</p>
            <p>You also tag <b>"Chased entry"</b> on 14 of those 38, versus 6 out of 96 at the open, so the midday problem looks more like boredom than a bad setup.</p>
          </div>
        </div>

        <div class="composer">
          <div class="input">Ask a follow-up… (⌘K for commands)</div>
          <span class="send">${SEND}</span>
        </div>
      </div>
    </div>
  </main>`
}

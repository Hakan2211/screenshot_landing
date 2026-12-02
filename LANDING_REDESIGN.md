# ChartLog landing page: redesign brief + image-model prompts

_Written 2026-12-02, after the app's 0.2.0 redesign (four sections: Today · Journal · Insights · Playbook)._

## Why redesign

1. **It shows the old app.** Every screenshot has the 15-item sidebar, the Inbox and the AI Chat page. The new Today page and pre-market brief, the feature that brings people back every morning, isn't mentioned.
2. **It's a feature dump.** It has 10 sections plus a ~70-bullet "complete list", and the same features are described two or three times. A trader skimming for 20 seconds can't find the three reasons to want it.
3. **The first screen is weak.** At 1440×900 the hero product shot is below the fold and fades in on scroll. The subtitle has low contrast.
4. **The CTAs mislead.** "⬇ Download for Windows" reads as a free download, but ChartLog is a BullBearz Yearly member benefit ($999/yr), which is only stated near the bottom. The download box says "Version 0.1".
5. **One claim needs care.** "Works with the wifi off" is still true for the journal and the local AI, but the Today brief needs internet.

## New structure: the trading day

| # | Section | Job | Visual |
|---|---|---|---|
| 1 | **Hero** | One promise + who it's for + honest CTA | Big real screenshot of **Today**, visible without scrolling |
| 2 | **Proof strip** | 4 facts in one row | "Local-first · DAS Trader import · AI on your GPU · Windows native" |
| 3 | **Before the bell** | Market brief + plan | Today screenshot, cropped to sector leadership + catalysts |
| 4 | **During the session** | One-keystroke capture, nothing to type | Small animation/still: hotkey → chart lands in Untagged |
| 5 | **After the close** | Import fills, journal, review, AI coach | Journal screenshot + trade detail |
| 6 | **Over time** | Find the edge, name the leak, follow your rules | Insights + Playbook screenshots |
| 7 | **Private by design** | Your data is a file; AI on your GPU; what goes online and why | Three short cards, no screenshot |
| 8 | **Pricing + FAQ** | "Included with BullBearz Yearly", members download | One card + 4 questions |
| 9 | **Every feature** | For the thorough reader | Collapsed by default ("Show all 70 features") |

Rules for every section: one headline, one sentence, at most 3 bullets, one visual. A feature is described once.

## Draft copy (so mockups render real words)

- **Hero headline:** "Your whole trading day, in one journal."
- **Hero sub:** "A pre-market brief before the bell, one-keystroke chart capture during the session, and an AI coach on your own GPU after the close. Built for momentum day traders on Windows."
- **Hero CTA:** primary "Get ChartLog with BullBearz", secondary "Member? Download". Small print: "Included with BullBearz Yearly · Windows 10/11 · v0.2".
- **Before the bell:** "Know the tape before you trade it." Sub: "Indices, yields, dollar, oil and gold, sector leadership against SPY, the morning's gappers, and this week's earnings, FDA dates and reverse splits, beside your own watchlist and rules."
- **During the session:** "One keystroke. Back to the trade." Sub: "Ctrl+Alt+J saves the chart from DAS without leaving it. Tag it later."
- **After the close:** "Your fills become a journal." Sub: "Import DAS executions, attach the charts, and review every trade with numbers after fees."
- **Over time:** "Find the edge. Name the leak." Sub: "What your setups, times of day and broken rules actually cost you."
- **Private:** "Your journal is a file on your disk." Three cards: *No account, no cloud* · *AI runs on your GPU* · *What goes online: market data for Today and a daily version check, nothing about you.*

## Image-model prompts

Paste the **Style block + one Section prompt** per generation. Use 16:10 for sections; for the full-page overview use a tall 9:16.

### Style block (prepend every time)

```
High-fidelity marketing landing page design for "ChartLog", a Windows desktop trading journal for momentum day traders. Flat, crisp, desktop web layout at 1440px wide, no device mockups of phones, no people, no stock photos.
Aesthetic: premium developer-tool marketing in the spirit of Linear.app and Raycast.com: dark, calm, confident, lots of breathing room, tight typography.
Colors: page background deep navy #0b1120, cards #111c31 with 1px hairline borders #22314e, text #e6edf7, muted text #94a6c0. Single brand accent emerald #059669 used ONLY for primary buttons, small eyebrow labels and focus details. Green #34d399 and red #f87171 appear ONLY inside product screenshots for P&L and price changes. No purple, no violet, no rainbow gradients; at most one faint emerald radial glow behind the hero screenshot.
Typography: Inter. Headlines 56–64px bold with tight letter-spacing, section headlines 40px, body 18px with comfortable line height, small uppercase emerald eyebrow labels above section headlines.
Product screenshots sit in a simple dark window frame (three small dots top-left, 12px radius, soft shadow). The app UI inside the screenshots has a left sidebar with ONLY four items: Today, Journal, Insights, Playbook, and Settings at the bottom.
All text must be legible and real English. No lorem ipsum, no gibberish.
```

### 1. Hero (above the fold, 16:10)

```
Section: the hero, everything visible in one 1440×900 viewport.
Top nav bar: small candlestick logo + "ChartLog" left; links "Features", "Pricing", "FAQ" center-right; a small outline button "Member download" and a solid emerald button "Get ChartLog" on the right.
Center: a small pill badge "New in 0.2 · Pre-market brief". Headline on two lines: "Your whole trading day," / "in one journal." Subheadline (max 2 lines, muted): "Pre-market brief before the bell. One-keystroke capture during the session. An AI coach on your own GPU after the close." Two buttons: solid emerald "Get ChartLog with BullBearz" and ghost "Member? Download". Under them in small muted text: "Included with BullBearz Yearly · Windows 10/11 · v0.2".
Below, starting at about 60% of the viewport height and bleeding off the bottom edge: a large, wide product screenshot of the app's "Today" page: a row of 10 market tiles (SPY, QQQ, IWM, DIA, VIX, 10Y Yield, DXY, Gold, WTI Oil, Bitcoin) with green/red % changes and sparklines; a "Sector leadership" horizontal bar chart; a "Movers & gappers" table; a "My plan" card on the right. A faint emerald glow behind the screenshot.
```

### 2. Proof strip + "Before the bell" (16:10)

```
Section: first a thin horizontal strip of four items separated by hairline dividers, each a tiny icon + short bold label + muted sub-label: "Local-first · no account", "DAS Trader import", "AI on your GPU", "Native Windows app".
Below it a two-column feature section. Left column: emerald eyebrow "BEFORE THE BELL", headline "Know the tape before you trade it.", one paragraph, and three short checkmark bullets: "Indices, yields, dollar, oil & gold", "Sectors ranked against SPY", "Earnings, FDA dates & reverse splits this week".
Right column: a product screenshot cropped to a "This week's catalysts" card showing a Mon–Fri grid of tickers with small "BMO" and "AMC" pills, and below it an "Economic events" list with times in ET and small amber/blue impact dots.
```

### 3. "During the session" + "After the close" (16:10)

```
Section with two stacked feature rows, alternating sides.
Row 1: text left, emerald eyebrow "DURING THE SESSION", headline "One keystroke. Back to the trade.", one sentence. Right: a simple illustration of a keyboard shortcut chip "Ctrl + Alt + J" with an arrow to a small stack of three chart thumbnails labeled "Untagged (3)".
Row 2: screenshot left, text right. Emerald eyebrow "AFTER THE CLOSE", headline "Your fills become a journal.", one sentence, three checkmark bullets: "DAS fills → round-turn trades", "Charts attach to each trade", "Every number after fees". The screenshot shows the app's Journal page: trades grouped by day, each a single row with a small chart thumbnail, ticker, LONG/SHORT pill, entry → exit, shares, and green/red P&L right-aligned; a "Week" summary panel on the right.
```

### 4. "Over time" + "Private by design" (16:10)

```
Section, top half: centered emerald eyebrow "OVER TIME", headline "Find the edge. Name the leak.", one sentence. Below, two product screenshots side by side, slightly overlapping: left the "Insights" page (five KPI cards and a green equity curve), right the "Playbook" page (rules with adherence bars and red "cost of breaking" amounts, goal progress rings).
Bottom half: headline "Your journal is a file on your disk." and three equal cards with a small line icon each: "No account, no cloud: one SQLite file and a folder of images", "AI runs on your GPU: vision, chat and reviews, fully offline", "What goes online: market data for Today and a daily version check. Nothing about you."
```

### 5. Pricing + FAQ + footer (16:10)

```
Section: centered headline "Included with BullBearz Yearly". One wide pricing card: left side "ChartLog for Windows", big text "Included", small muted "with BullBearz Yearly, $999/year", and a 2-column checklist of six items (Every feature, Unlimited trades & screenshots, Full local AI stack, CSV import & export, Backup & restore, Future updates). Right side: solid emerald button "Join BullBearz Yearly" and below it a ghost button "Member? Sign in to download", plus small text "v0.2 · 5.5 MB · Windows 10/11".
Below: an FAQ with four collapsed rows: "How do I get it?", "What if I leave BullBearz?", "What does the app send online?", "Which GPUs run the local AI?". Then a link "Show all 70 features" with a chevron. Minimal footer: logo, © line, three links.
```

### 6. Full-page overview (optional, tall 9:16)

```
The complete landing page as one tall scroll, top to bottom: hero with the large Today screenshot; a thin four-item proof strip; "Before the bell" feature row; "During the session" row; "After the close" row with the Journal screenshot; "Over time" with two overlapping screenshots; three "Private by design" cards; pricing card and FAQ; footer. Generous spacing, consistent left edges, each section one headline + one visual.
```

### Iterating tips
- If the model invents a big sidebar in the screenshots, add *"the app sidebar has ONLY four items"* at the end.
- If text is garbled, ask for fewer words: drop the bullets and keep headline + sub.
- Save outputs to `mockups/v2/`. These mockups are for layout and mood only; the real page will use real screenshots of the 0.2 app, re-rendered with `npm run mockups`.

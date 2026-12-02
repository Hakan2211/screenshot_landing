> **Superseded (2026-12-02).** The 0.2 page uses captures of the real app, made with
> `npm run capture` (scripts/capture-app.mjs). See LANDING_REDESIGN.md. The specs below
> describe the retired 0.1 screenshots and are kept for history.

# ChartLog landing page — screenshot specs

> **All 13 screenshots are built and delivered.** They're rendered as real HTML
> mockups (`mockups/screens/*.mjs`) and screenshotted headlessly at exactly
> 1600 × 1000 into `src/assets/shots/`:
>
> ```bash
> npm run mockups              # re-render all 13
> npm run mockups -- inbox     # re-render just the ones matching "inbox"
> npm run shots                # delivery report
> ```
>
> To change a screen, edit its file in `mockups/screens/` and re-run — don't edit
> the PNGs. The prompts below are the spec each mockup implements; they're kept so
> you can also feed them to an image model if you'd prefer a generated look.
> Any file dropped into `src/assets/shots/` wins regardless of how it was made.

Replacements should be **1600 × 1000 (16:10)**, saved into **`src/assets/shots/`**
under the **exact filename** listed. A slot with no file renders a labeled
placeholder rather than a broken image.

## Where each image lands

| # | Filename | Page section | Frame size |
|---|---|---|---|
| 1 | `hero-dashboard.png` | Hero (top of page) + social preview image | Large, ~980px wide |
| 2 | `inbox.png` | Capture | Half-width |
| 3 | `journal.png` | Log | Half-width |
| 4 | `calendar.png` | Log (below journal) | Half-width |
| 5 | `import.png` | Import | Half-width |
| 6 | `dashboard-performance.png` | Analytics → "Dashboard" card | Small, in-card |
| 7 | `reports.png` | Analytics → "Reports" card | Small, in-card |
| 8 | `vision-extract.png` | Local AI → "Vision extraction" card | Small, in-card |
| 9 | `ai-chat.png` | Local AI → "Chat with your journal" card | Small, in-card |
| 10 | `ai-review.png` | Local AI → "AI daily & weekly reviews" card | Small, in-card |
| 11 | `coach.png` | Local AI → "Edge coach" card | Small, in-card |
| 12 | `rules-goals.png` | Process | Half-width |
| 13 | `flashcards.png` | Process (below rules) | Half-width |

Frames crop with `object-position: top`, so the important content belongs in the
**upper two-thirds** — the bottom edge can be cut in the small in-card frames.
The mockups are laid out with this in mind.

If you rename a file, rename the matching `id` in `src/data/shots.ts` too.

## Shared style block (prepend to every prompt)

> High-fidelity desktop app UI mockup of a modern dark trading-journal application called "ChartLog". Very dark blue-slate background (#0b1120), slightly lighter card panels (#111c31) with subtle 1px borders and rounded corners (12px), clean sans-serif typography (Inter/Segoe UI style). Left sidebar navigation (dark, 260px) with a small emerald-green logo square with white bar-chart icon, app name "ChartLog", grouped nav items with thin icons: Capture (Inbox, Import), Log (Journal, Trades, Calendar, Bundles), Analyze (Dashboard, Reports, Review, AI Chat), Plan (Rules & Goals, Ideas, Watchlists, Themes), Settings at the bottom. Emerald green (#059669) is the accent color for active nav items, primary buttons and highlights. Profit numbers in soft green (#34d399), loss numbers in soft red (#f87171); everything else neutral. Flat design, no glassmorphism, no photos, crisp readable text, 16:10 desktop window, no browser chrome, no mouse cursor.

## 1. `hero-dashboard.png` — Dashboard (hero shot)

Main content: page title "Dashboard" with tab pills (Overview active, Performance, Distribution, Discipline). A row of 6 stat cards: "Net P&L $12,847.50" in green with small +18.2% delta, "Win rate 61.4%", "Profit factor 2.31", "Avg win / loss $412 / -$187", "Avg R 1.8R", "Best / worst $2,140 / -$890". Below: a large area chart card "Equity curve" — smooth emerald green area line rising left to right with a faint red drawdown area beneath it, range pills 1M 3M 6M YTD 1Y ALL. Next to it two bar chart cards: "P&L by ticker" and "P&L by setup", vertical bars mostly green with a few red, ticker labels like SOUN, NVDA, TSLA, GME beneath the bars.

## 2. `inbox.png` — Capture inbox

Main content: page title "Inbox" with subtitle "Untagged captures", a green button "✨ Analyze inbox (4)" and a "Paste (Ctrl+V)" button top right. A responsive grid of 8 stock-chart screenshot thumbnails (dark candlestick charts, green/red candles, DAS-Trader style with volume bars). Some thumbnails have a small emerald ticker chip ("SOUN", "NVDA"); two have a small sparkle chip reading "✨ SOUN long 5.10→5.85 · 5m"; one has a dashed "🏷 ticker" tag affordance; one shows a small selection check-circle in the corner. The sidebar Inbox item is active with a green badge "8".

## 3. `journal.png` — Journal (day-grouped trade cards)

Main content: page title "Journal", a segmented Day/Week/Month toggle (Day active) and a filter bar (search input, filter chips, date-range). Below, two day groups with headers like "Wed, Jul 29 — 3 trades · +$1,245.00" (green total) and "Tue, Jul 28 — 2 trades · -$310.00" (red). Under each header, horizontal trade cards: small chart thumbnail on the left, then ticker in bold ("SOUN"), neutral side badge "Long", entry→exit "5.10 → 5.85", size "1,000 shs", P&L in green "+$750.00", "1.9R", setup chip "Gap & Go", small tags.

## 4. `calendar.png` — P&L calendar heatmap

Main content: page title "Calendar", subtitle "Track your daily performance", month navigation "‹ July 2026 ›" with a Today button, and a right-aligned metrics strip: "Monthly P&L +$8,420" (green), "Trades 47", "Win rate 63%". A monday-start month grid of large rounded day cells: profitable days filled with green at varying intensity showing amounts like "+$1,240", losing days red like "-$380", empty days plain dark. A few green days carry a tiny emerald dot (goal hit). Clean, spacious, card-panel wrapped.

## 5. `import.png` — CSV import wizard

Main content: page title "Import", a 3-step indicator (1 Choose file ✓, 2 Map columns ✓, 3 Preview — active). A summary strip: "23 new trades · 61 fills (58 new, 3 duplicates) · 1 open position · 0 errors". Below, a preview table of would-be trades with columns Date, Ticker, Side (neutral gray badges Long/Short), Qty, Entry, Exit, Fees, P&L (green/red values like +$143.52, -$67.20). Preset dropdown reading "DAS Tickets — with fees" and buttons "Back" and a green "Import 23 trades".

## 6. `dashboard-performance.png` — Performance buckets

Main content: Dashboard page with the "Performance" tab active. A dimension dropdown reading "Market cap" and a metric toggle (Net P&L active, Win rate, Expectancy). A vertical bar chart card where buckets like Nano, Micro, Small, Mid, Large each show green or red bars (Micro strongly green +$6,240, Large red -$1,830). Below, a sortable table "Breakdown" with columns Bucket, Trades, Win rate, Net P&L (colored), Expectancy, Avg R.

## 7. `reports.png` — Reports (deep analysis)

Main content: page title "Reports" with subtitle "Where your edge is, and where it leaks", tab pills: Overview, Days & times (active), Win vs loss days, Drawdowns, Compare, Tags. Two chart cards side by side: "P&L by day of week" (bars Mon–Fri, Tue and Thu green, Fri red) and "P&L by time of day" (buckets Open 9:30–10:30 strongly green, Midday red, Afternoon small green). Below a wide table with per-bucket stats (trades, win rate, expectancy, net P&L colored green/red).

## 8. `vision-extract.png` — AI vision extraction review

Main content: the Inbox page dimmed behind a centered modal "✨ AI read this chart". Left side of the modal: a chart screenshot thumbnail. Right side: field rows — Ticker "SOUN", Side "Long" (neutral gray badge), Entry "5.10", Exit "5.85", Size "1,000", Timeframe "5m" — plus a thin emerald confidence bar labeled "Confidence 92%" and a short italic reasoning line. Footer buttons: "Dismiss", "Re-analyze", "Accept tags", and a green primary "Create trade".

## 9. `ai-chat.png` — Chat with your journal

Main content: page title "AI Chat". A left mini-sidebar inside the page listing saved conversations ("Where's my edge?", "Friday review", "SOUN post-mortem") with a "New chat" button. Main thread: user bubble on the right "Where am I actually making money?"; below it two small neutral activity chips with a wrench icon: "get_stats" and "get_bucket · timeOfDay"; then an assistant message on the left in rendered markdown with a short paragraph and a small table showing "Open 9:30–10:30 | +$9,420 | 71%" (green) and "Midday | -$2,130 | 38%" (red), ending with a one-line takeaway. A message input at the bottom with a green send button.

## 10. `ai-review.png` — AI weekly review

Main content: page title "Review" with segmented modes (Weekly review, Flashcards, AI reviews — active). Left: a history sidebar listing saved reviews ("Week of Jul 21", "Jul 24 daily", "Morning digest · Jul 25"). Main panel: kind pills Daily / Weekly (active) / Morning digest, a date field, and a generated markdown document with four bold section headings: "What worked", "What broke", "Rule adherence", "One focus for next week" — each with 2–3 concise bullet lines. Meta line "Generated by gemma-4-27b · updated Jul 27" and buttons Edit / Regenerate / Delete.

## 11. `coach.png` — Edge insights + AI coach

Main content: Dashboard Overview section showing a row of 4 insight cards with neutral emerald-tinted icon badges: "Edge: Long trades" with "+$26,200" in green, "Leak: Midday entries" with "-$4,300" in red, "Process: Rules followed vs broken" with "$24k vs -$1.8k", "Discipline: 3 over-traded days". Below, a "Coach" panel with a sparkle icon and 2 short paragraphs of coaching text ("Your edge / What's costing you" headings), a meta line "gemma-4-27b · 214 trades" and a "Regenerate" ghost button.

## 12. `rules-goals.png` — Rules & Goals

Main content: page title "Rules & Goals". Three stacked section cards with emerald icon badges: "Trading rules" — a list of rules ("Wait for the first pullback", "Max 3 trades before 10:00", "Never add to a loser") each with an active toggle; "Goals" — rows like "Daily P&L ≥ $500" and "Weekly trades ≤ 15" each with a slim emerald progress bar and current value; "Mistake types" — chips with usage counts ("Chased entry × 12", "Oversized × 5", "No stop × 3") and a cost column in red. Inline "+ Add rule" input at the bottom of the first card.

## 13. `flashcards.png` — Trade flashcards

Main content: Review page with segmented modes (Weekly review, Flashcards — active, AI reviews). A centered large flashcard: a full-width dark candlestick chart screenshot on top, question text "What happened next? How did you manage it?", and below the reveal: fact rows P&L "+$750.00" (green), R "1.9R", Side "Long" (neutral), Cycle "Hot" (neutral), plus a notes line. Three grade buttons at the bottom: "Again" (amber outline), "Good" (neutral), "Easy" (emerald). A small "12 due today" counter top right.

/**
 * Every screenshot slot on the landing page.
 *
 * These are captures of the REAL app (0.2 UI), taken from the app's browser
 * harness with fully synthetic demo data: `npm run capture` (see
 * scripts/capture-app.mjs). A slot with no file renders a labeled placeholder.
 */
export type Shot = {
  /** Filename stem. The file must be `src/assets/shots/<id>.png`. */
  id: string
  /** Alt text. Also what the placeholder announces to screen readers. */
  alt: string
  /** Short human label shown in the placeholder frame. */
  label: string
}

export const shots = {
  today: {
    id: 'today',
    label: 'Today',
    alt: 'ChartLog Today page: market tiles, sector leadership, movers and gappers, economic events and the trading plan',
  },
  catalysts: {
    id: 'today-catalysts',
    label: "This week's catalysts",
    alt: "This week's catalysts: earnings by day with before-open and after-close labels",
  },
  economic: {
    id: 'today-economic',
    label: 'Economic events',
    alt: 'Economic events with release times in ET and impact markers',
  },
  sectors: {
    id: 'today-sectors',
    label: 'Sector leadership',
    alt: 'Sector ETFs ranked by performance against SPY',
  },
  movers: {
    id: 'today-movers',
    label: 'Movers & gappers',
    alt: 'Movers and gappers ranked by pre-market gap with volume and float',
  },
  plan: {
    id: 'today-plan',
    label: 'My plan',
    alt: "Today's watchlist, daily goal progress and focus rules",
  },
  untagged: {
    id: 'today-untagged',
    label: 'Untagged screenshots',
    alt: 'Three captured chart screenshots waiting to be tagged',
  },
  journal: {
    id: 'journal',
    label: 'Journal',
    alt: 'ChartLog journal: trades grouped by day with chart thumbnails, entry and exit, and net P&L',
  },
  insights: {
    id: 'insights',
    label: 'Insights',
    alt: 'Insights overview: net P&L, win rate, profit factor and the equity curve',
  },
  playbook: {
    id: 'playbook',
    label: 'Playbook',
    alt: 'Playbook: trading rules with adherence and cost of breaking them, plus goal progress',
  },
} as const satisfies Record<string, Shot>

export type ShotKey = keyof typeof shots

/**
 * Every screenshot slot on the landing page.
 *
 * Drop a PNG named `<id>.png` into `src/assets/shots/` and the slot fills itself.
 * Until then the frame renders a labeled placeholder. Rendered at 1600x1000 (16:10).
 *
 * Image-generation prompts for each id live in PROMPTS.md.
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
  hero: {
    id: 'hero-dashboard',
    label: 'Dashboard',
    alt: 'ChartLog dashboard: stat cards, equity curve with drawdown overlay, P&L by ticker and setup',
  },
  inbox: {
    id: 'inbox',
    label: 'Capture inbox',
    alt: 'ChartLog inbox: captured chart screenshots with ticker tags and AI extraction chips',
  },
  journal: {
    id: 'journal',
    label: 'Journal',
    alt: 'ChartLog journal: trade cards grouped by day with daily P&L totals',
  },
  calendar: {
    id: 'calendar',
    label: 'P&L calendar',
    alt: 'ChartLog P&L calendar heatmap with monthly stats and goal dots',
  },
  import: {
    id: 'import',
    label: 'Import wizard',
    alt: 'ChartLog CSV import wizard: column mapping and preview of trades to be created',
  },
  performance: {
    id: 'dashboard-performance',
    label: 'Performance buckets',
    alt: 'Dashboard performance tab: P&L bucketed by market cap with a breakdown table',
  },
  reports: {
    id: 'reports',
    label: 'Reports',
    alt: 'ChartLog reports: P&L by day of week and time of day with per-bucket stats',
  },
  vision: {
    id: 'vision-extract',
    label: 'Vision extraction',
    alt: 'AI vision extraction review: fields read from a chart screenshot with a confidence bar',
  },
  chat: {
    id: 'ai-chat',
    label: 'AI chat',
    alt: 'AI chat about the journal with tool-call activity chips and a stats table',
  },
  review: {
    id: 'ai-review',
    label: 'AI review',
    alt: 'AI-generated weekly review with sections and a saved-review history sidebar',
  },
  coach: {
    id: 'coach',
    label: 'Edge coach',
    alt: 'Edge insight cards and the AI coach panel on the dashboard',
  },
  rules: {
    id: 'rules-goals',
    label: 'Rules & Goals',
    alt: 'Rules & Goals: rule checklist, goal progress bars and mistake taxonomy',
  },
  flashcards: {
    id: 'flashcards',
    label: 'Flashcards',
    alt: 'Trade flashcard: chart-first spaced-repetition review with grade buttons',
  },
} as const satisfies Record<string, Shot>

export type ShotKey = keyof typeof shots

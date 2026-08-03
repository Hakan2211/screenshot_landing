# ChartLog — landing page

Marketing site for ChartLog, the screenshot-first trading journal.
Built with **TanStack Start** (SSR), **Tailwind CSS v4** and **Framer Motion**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # dist/client + dist/server
npm run preview    # serve the production build
npm run typecheck
npm run shots      # which screenshots are delivered / still missing
npm run mockups    # re-render the 13 product screenshots
```

## Screenshots

All 13 product screenshots are **generated, not stock**. Each one is a real HTML
mockup under `mockups/screens/`, rendered headlessly by Chrome at exactly
**1600 × 1000 (16:10)** into `src/assets/shots/`:

```bash
npm run mockups              # all 13
npm run mockups -- inbox     # only ids matching "inbox"
```

That keeps the marketing shots pixel-crisp, on-brand by construction (they import
the same tokens as the site), and regenerable when the product changes — edit a
screen's `.mjs` file and re-run rather than editing a PNG. Requires a local
Chrome; set `CHROME_PATH` if it isn't in the default location.

Slots are wired up by a build-time glob (`src/data/shotFiles.ts`), so:

- dropping any `<id>.png` into `src/assets/shots/` overrides that slot, whatever
  made it — a real app capture, an AI-generated image, anything
- a slot with **no** file renders a labeled placeholder, never a 404

Reference: slot metadata (id, alt text, label) lives in `src/data/shots.ts`;
per-screen specs and where each image lands are in [`PROMPTS.md`](./PROMPTS.md).

Frames crop with `object-position: top` — keep important content in the upper
two-thirds of any replacement image.

## Structure

```
src/
  routes/
    __root.tsx          document shell, SEO + Open Graph meta
    index.tsx           composes the landing page from sections
  components/
    Nav.tsx             sticky nav, gains its background on scroll
    Hero.tsx            staggered intro + scroll-linked screenshot tilt
    Footer.tsx
    sections/           one file per page section
    ui/
      Section.tsx       section band + two-column Split layout
      Shot.tsx          16:10 app-window frame with placeholder fallback
      primitives.tsx    Button, Card, Kicker, TickList, Kbd, …
    motion/Reveal.tsx   Reveal / RevealGroup / RevealItem scroll animations
  data/
    shots.ts            screenshot manifest — the source of truth
    shotFiles.ts        build-time glob over src/assets/shots
    features.ts         the "every feature" list
  assets/shots/         the 13 rendered PNGs (generated)
  styles.css            Tailwind v4 @theme design tokens
mockups/
  theme.mjs             tokens + seeded RNG (renders are deterministic)
  shell.mjs             app shell: sidebar, page chrome, shared CSS
  charts.mjs            SVG candlesticks, equity curve, bar charts
  parts.mjs             stat cards, pills, card headers
  screens/*.mjs         one file per screenshot
scripts/
  shots.mjs             delivery report for `npm run shots`
  render-mockups.mjs    headless Chrome renderer for `npm run mockups`
reference/              the original static index.html this replaced
```

## Motion

All scroll animations go through `src/components/motion/Reveal.tsx`, and every
animated component checks `useReducedMotion()` — with **prefers-reduced-motion**
the page renders fully static (no fades, no ambient glow, no scroll-linked tilt).

## Configuration

- `VITE_SITE_URL` — absolute site origin (e.g. `https://chartlog.app`). Social
  crawlers reject relative `og:image` URLs, so set this for production builds.

The build prerenders to static HTML (`dist/client/index.html`) — there are no
server functions, so any static host will serve it. `vercel.json` points Vercel
at `dist/client`; without that it serves `dist/`, finds no `index.html` and
404s.
- ChartLog is not downloaded from this site. It ships with a yearly BullBearz
  membership, so both CTAs point at the member area — see `src/data/links.ts`,
  where `BULLBEARZ_ORIGIN` is still a placeholder.

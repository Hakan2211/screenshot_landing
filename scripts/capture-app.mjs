/**
 * Captures the landing page's product shots from the REAL ChartLog UI.
 *
 * The app's browser harness (screenshot_app/dev.html) mocks the backend; its
 * `demo-marketing` mode loads plausible, fully synthetic trades, market data
 * and chart images. Start it first, then run this:
 *
 *   (in screenshot_app)   npx vite --port 1420
 *   (here)                npm run capture            # all shots
 *                         npm run capture -- today   # only matching ids
 *
 * Writes 2x-density PNGs to src/assets/shots/. Override the harness URL with
 * APP_URL and Chrome with CHROME_PATH.
 */
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'src/assets/shots')
const APP = process.env.APP_URL ?? 'http://localhost:1420/dev.html'

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
]
  .filter(Boolean)
  .find((p) => existsSync(p))
if (!chrome) {
  console.error('Chrome not found. Set CHROME_PATH to your Chrome executable.')
  process.exit(1)
}

/**
 * Each shot: a route, a viewport, and optionally a `card` — the heading text of
 * one card to capture on its own instead of the whole window.
 */
const SHOTS = [
  { id: 'today', route: '/', width: 1600, height: 1000 },
  { id: 'today-sectors', route: '/', width: 1600, height: 1000, card: 'Sector leadership' },
  { id: 'today-catalysts', route: '/', width: 1600, height: 1100, card: "This week's catalysts" },
  { id: 'today-economic', route: '/', width: 1600, height: 1000, card: 'Economic events' },
  { id: 'today-movers', route: '/', width: 1600, height: 1000, card: 'Movers & gappers' },
  { id: 'today-plan', route: '/', width: 1600, height: 1000, card: 'My plan' },
  { id: 'today-untagged', route: '/', width: 1600, height: 1100, card: 'Untagged screenshots (3)' },
  { id: 'journal', route: '/journal', width: 1600, height: 1000 },
  { id: 'insights', route: '/insights', width: 1600, height: 1000 },
  { id: 'playbook', route: '/playbook', width: 1600, height: 1000 },
]

const filter = process.argv.slice(2)
const shots = SHOTS.filter((s) => !filter.length || filter.some((q) => s.id.includes(q)))
mkdirSync(outDir, { recursive: true })

const browser = await puppeteer.launch({ executablePath: chrome, headless: true })
try {
  const page = await browser.newPage()
  for (const s of shots) {
    await page.setViewport({ width: s.width, height: s.height, deviceScaleFactor: 2 })
    // A fresh load per shot: demo mode is read from the URL at startup, and the
    // persisted UI state must not carry filters from one shot into the next.
    await page.goto('about:blank')
    await page.goto(`${APP}#${s.route}?demo-marketing`, { waitUntil: 'networkidle0' })
    await page.evaluate(() => localStorage.clear())
    await page.reload({ waitUntil: 'networkidle0' })
    await page.waitForFunction(() => !document.body.innerText.includes('Loading'), { timeout: 15000 })
    await new Promise((r) => setTimeout(r, 900)) // charts animate in
    // No cursor, no hover states, no focus rings in a product shot.
    await page.mouse.move(0, 0)
    const file = join(outDir, `${s.id}.png`)
    if (s.card) {
      const handle = await page.evaluateHandle((title) => {
        const h = [...document.querySelectorAll('section h2')].find((x) => x.textContent?.trim() === title)
        return h?.closest('section') ?? null
      }, s.card)
      const el = handle.asElement()
      if (!el) throw new Error(`${s.id}: no card titled "${s.card}"`)
      await el.screenshot({ path: file })
    } else {
      await page.screenshot({ path: file })
    }
    console.log(`✓ ${s.id}`)
  }
} finally {
  await browser.close()
}

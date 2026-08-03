/**
 * Renders every mockup in mockups/screens/ to src/assets/shots/<id>.png
 * at exactly 1600x1000 (16:10) using headless Chrome.
 *
 *   npm run mockups           # render all
 *   npm run mockups -- inbox  # render only matching ids
 *
 * Needs a local Chrome. Override with CHROME_PATH if it isn't in the default spot.
 */
import { readdirSync, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import puppeteer from 'puppeteer-core'
import { doc } from '../mockups/shell.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const screensDir = join(root, 'mockups/screens')
const outDir = join(root, 'src/assets/shots')

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p))
if (!chrome) {
  console.error('Chrome not found. Set CHROME_PATH to your Chrome executable.')
  process.exit(1)
}

const filter = process.argv.slice(2)
const files = readdirSync(screensDir)
  .filter((f) => f.endsWith('.mjs'))
  .filter((f) => !filter.length || filter.some((q) => f.includes(q)))

if (!files.length) {
  console.error('No screens matched', filter)
  process.exit(1)
}

mkdirSync(outDir, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1'],
})

let ok = 0
for (const file of files.sort()) {
  const mod = await import(pathToFileURL(join(screensDir, file)).href)
  const id = mod.id ?? file.replace(/\.mjs$/, '')
  const page = await browser.newPage()
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1 })
  await page.setContent(doc(mod.render(), mod.css ?? ''), { waitUntil: 'load' })
  await page.evaluateHandle('document.fonts.ready')
  await page.screenshot({
    path: join(outDir, `${id}.png`),
    clip: { x: 0, y: 0, width: 1600, height: 1000 },
  })
  await page.close()
  console.log(`  ✓ ${id}.png`)
  ok++
}

await browser.close()
console.log(`\n${ok} screenshot${ok === 1 ? '' : 's'} rendered to src/assets/shots/ at 1600x1000\n`)

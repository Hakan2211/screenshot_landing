/**
 * Reports which landing-page screenshots have been delivered and which are still
 * missing. Run with `npm run shots`.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const shotsDir = join(root, 'src/assets/shots')
const manifest = readFileSync(join(root, 'src/data/shots.ts'), 'utf8')

const ids = [...manifest.matchAll(/^\s*id: '([^']+)'/gm)].map((m) => m[1])
if (ids.length === 0) {
  console.error('No shot ids found in src/data/shots.ts')
  process.exit(1)
}

const delivered = new Set(
  existsSync(shotsDir)
    ? readdirSync(shotsDir)
        .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
        .map((f) => f.replace(/\.\w+$/, ''))
    : [],
)

const missing = ids.filter((id) => !delivered.has(id))

console.log(`\nScreenshots: ${ids.length - missing.length}/${ids.length} delivered\n`)
for (const id of ids) {
  console.log(`  ${delivered.has(id) ? '✓' : '·'} ${id}.png`)
}

const extra = [...delivered].filter((id) => !ids.includes(id))
if (extra.length) {
  console.log(`\nUnused files in src/assets/shots (no slot claims them):`)
  for (const id of extra) console.log(`  ? ${id}`)
}

if (missing.length) {
  console.log(
    `\n${missing.length} still missing. Prompts for each are in PROMPTS.md.\n`,
  )
} else {
  console.log('\nAll slots filled.\n')
}

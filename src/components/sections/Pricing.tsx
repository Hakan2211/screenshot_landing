import { Reveal } from '#/components/motion/Reveal'
import { Button, Wrap } from '#/components/ui/primitives'
import { JOIN_URL, MEMBER_DOWNLOAD_URL } from '#/data/links'
import { featureGroups } from '#/data/features'

const included = [
  'Every feature, no cut-down edition',
  'Unlimited trades and screenshots',
  'The full local AI stack',
  'CSV import and export',
  'Backup and restore',
  'Future updates',
]

const FEATURE_COUNT = featureGroups.reduce((n, g) => n + g.items.length, 0)

const questions = [
  {
    q: 'How do I get it?',
    a: 'Join BullBearz on the yearly plan. ChartLog then appears as a download inside your member account: sign in, click once, install. Nothing to buy separately and no licence key to keep track of.',
  },
  {
    q: 'What if I leave BullBearz?',
    a: 'ChartLog keeps working. There is no licence check: your membership gets you the download, not permission to run it. Your journal is a SQLite file on your own disk and stays yours.',
  },
  {
    q: 'What does the app send online?',
    a: "Two things, neither about you. The Today page fetches market data (prices, earnings, economic and FDA calendars) from public sources. Once a day the app reads a small version file from this site to tell you when an update is out; you can switch that off in Settings. Cloud AI is off unless you add your own key.",
  },
  {
    q: 'Do I need a GPU for the AI?',
    a: 'Only for the local AI features. ChartLog scans your hardware and recommends a model for your VRAM, from small models on 4 GB cards up to 27B on 24 GB. Everything else, including the journal, analytics and the market brief, works on any Windows 10/11 PC.',
  },
  {
    q: 'How do updates work?',
    a: 'When a new version is out, ChartLog shows an update button in the sidebar with what changed. It takes you to your member downloads; install over the old version and your journal, screenshots and settings are kept.',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-28 md:py-40">
      <Wrap>
        <Reveal className="mx-auto max-w-[640px] text-center">
          <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-profit">
            Pricing
          </div>
          <h2 className="text-balance text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            Included with BullBearz Yearly.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            ChartLog isn't sold separately. Every yearly member gets the whole app.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-[960px] md:mt-16">
          <div className="grid gap-10 rounded-[20px] border border-brand/35 bg-gradient-to-b from-card-2 to-card p-8 md:grid-cols-[1fr_1.1fr_auto] md:items-center md:gap-12 md:p-12">
            <div>
              <div className="text-[13px] font-semibold text-muted">ChartLog for Windows</div>
              <div className="mt-2 text-[44px] font-extrabold leading-none tracking-[-0.035em]">Included</div>
              <div className="mt-3 text-sm text-muted">with BullBearz Yearly, $999/year</div>
            </div>
            <ul className="grid list-none gap-3 p-0 text-[15px] text-dim">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="text-profit" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 md:min-w-[220px]">
              <Button href={JOIN_URL} size="lg">
                Join BullBearz Yearly
              </Button>
              <Button href={MEMBER_DOWNLOAD_URL} variant="ghost">
                Member? Sign in to download
              </Button>
              <p className="text-center text-[12.5px] text-muted">v0.2 · 5.5 MB · Windows 10/11</p>
            </div>
          </div>
        </Reveal>
      </Wrap>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faq" className="pb-28 md:pb-40">
      <Wrap className="max-w-[820px]">
        <Reveal>
          <h2 className="mb-8 text-center text-[clamp(26px,3vw,34px)] font-extrabold tracking-[-0.02em]">
            Questions
          </h2>
          <div className="divide-y divide-line rounded-[var(--radius-frame)] border border-line">
            {questions.map((item) => (
              <details key={item.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold">
                  {item.q}
                  <span className="text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-6 text-[15px] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Wrap>
    </section>
  )
}

/** The exhaustive list, for the thorough reader: one click away, not in the way. */
export function AllFeatures() {
  return (
    <section id="features" className="border-t border-line pb-24 pt-16">
      <Wrap>
        <details className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-dim transition-colors hover:border-muted hover:text-ink">
            <span className="group-open:hidden">Show all {FEATURE_COUNT} features</span>
            <span className="hidden group-open:inline">Hide the feature list</span>
            <span className="transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
          </summary>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {featureGroups.map((group) => (
              <div key={group.group}>
                <h3 className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.12em] text-muted">
                  {group.group}
                </h3>
                <ul className="grid list-none gap-2.5 p-0">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-dim">
                      <span className="text-profit" aria-hidden="true">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </Wrap>
    </section>
  )
}

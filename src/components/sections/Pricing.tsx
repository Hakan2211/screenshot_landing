import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import { Button, Kicker, Lead, SectionHeading } from '#/components/ui/primitives'
import { JOIN_URL, MEMBER_DOWNLOAD_URL } from '#/data/links'

const included = [
  'Every feature on this page',
  'Unlimited trades, screenshots and bundles',
  'All analytics, reports and the P&L calendar',
  'The full local AI stack (vision, chat, reviews, coach)',
  'CSV import and export, backup and restore',
  'Future updates',
]

const questions = [
  {
    q: 'How do I get it?',
    a: 'Join BullBearz on the yearly plan. ChartLog then appears as a download inside your member account — sign in, click once, install. Nothing to buy separately and no licence key to keep track of.',
  },
  {
    q: 'What if I leave BullBearz?',
    a: 'ChartLog keeps working. There is no licence check — your membership gets you the download, not permission to run it. The app sends nothing about you anywhere; the only thing it fetches from us is a tiny version file once a day to tell you when an update is out, and you can switch that off. Your journal is a SQLite file on your own disk and it stays yours whatever happens to your membership.',
  },
  {
    q: 'Why is it not sold on its own?',
    a: 'ChartLog runs entirely on your machine, so it earns us nothing to run and nothing to support at scale. It exists to make BullBearz members better traders, which is worth more to us than a second checkout page.',
  },
]

export function Pricing() {
  return (
    <Section id="pricing">
      <Reveal className="text-center">
        <Kicker>Pricing</Kicker>
        <SectionHeading>Included with your BullBearz membership</SectionHeading>
        <Lead className="mx-auto">
          ChartLog is not sold separately. Every yearly BullBearz member gets the
          whole application, at no extra cost.
        </Lead>
      </Reveal>

      <div className="mt-11 grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
        <Reveal>
          <div className="flex h-full flex-col rounded-[var(--radius-frame)] border border-brand/40 bg-gradient-to-b from-card-2 to-card p-8 shadow-[inset_0_0_70px_rgb(5_150_105_/_0.08)]">
            <div className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-profit">
              ChartLog for Windows
            </div>
            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-[52px] font-extrabold leading-none tracking-[-0.04em]">
                Included
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">
              With BullBearz Yearly — $999/year. Not a trial, not a cut-down
              edition: the whole application.
            </p>

            <ul className="mt-7 grid list-none gap-2.5 p-0">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-dim">
                  <span
                    className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-md bg-brand/15 text-[11px] font-extrabold text-profit"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-1">
              <Button href={JOIN_URL} size="lg" className="w-full">
                Join BullBearz Yearly
              </Button>
              <p className="mt-3 text-center text-[12.5px] text-muted">
                Already a member?{' '}
                <a
                  href={MEMBER_DOWNLOAD_URL}
                  className="font-semibold text-profit underline underline-offset-2"
                >
                  Sign in to download
                </a>
              </p>
              <p className="mt-2 text-center text-[12.5px] text-muted">
                Version 0.1 · ~5.5 MB · Windows 10 and 11
              </p>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-1" stagger={0.09} delay={0.08}>
          {questions.map((item) => (
            <RevealItem key={item.q}>
              <div className="h-full rounded-[var(--radius-frame)] border border-line bg-card p-7">
                <h3 className="mb-2.5 text-[17px] font-bold tracking-[-0.01em]">
                  {item.q}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted">{item.a}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  )
}

import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import { Button, Kicker, Lead, SectionHeading } from '#/components/ui/primitives'

const included = [
  'Every feature on this page',
  'Unlimited trades, screenshots and bundles',
  'All analytics, reports and the P&L calendar',
  'The full local AI stack (vision, chat, reviews, coach)',
  'CSV import and export, backup and restore',
  'Future updates',
]

const notCharged = [
  {
    q: 'Why is it free?',
    a: 'There is no server to pay for. ChartLog runs entirely on your machine, so a second user costs us nothing. Charging rent for software that uses none of our resources would be hard to justify.',
  },
  {
    q: 'What about the AI?',
    a: 'The local models are free and open weights. You download one once and run it on your own GPU. If you would rather use a cloud model, you bring your own API key and pay that provider directly, never us.',
  },
  {
    q: 'Is there a catch?',
    a: 'No account, no telemetry, no upsell screen, no feature held back for a paid tier. Your journal is a SQLite file on your disk. If ChartLog disappeared tomorrow, your data would still open.',
  },
]

export function Pricing() {
  return (
    <Section id="pricing">
      <Reveal className="text-center">
        <Kicker>Pricing</Kicker>
        <SectionHeading>Free, and here is why that is not a trick</SectionHeading>
        <Lead className="mx-auto">
          One tier. Everything in it. No account to create and no card to enter.
        </Lead>
      </Reveal>

      <div className="mt-11 grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
        <Reveal>
          <div className="flex h-full flex-col rounded-[var(--radius-frame)] border border-brand/40 bg-gradient-to-b from-card-2 to-card p-8 shadow-[inset_0_0_70px_rgb(5_150_105_/_0.08)]">
            <div className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-profit">
              ChartLog for Windows
            </div>
            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-[64px] font-extrabold leading-none tracking-[-0.04em]">
                $0
              </span>
              <span className="text-[15px] text-muted">forever</span>
            </div>
            <p className="mt-3 text-sm text-muted">
              Not a trial. Not a freemium tier. The whole application.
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
              <Button href="#download" size="lg" className="w-full">
                ⬇ Download for Windows
              </Button>
              <p className="mt-3 text-center text-[12.5px] text-muted">
                Version 0.1 · ~15 MB · Windows 10 and 11
              </p>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-1" stagger={0.09} delay={0.08}>
          {notCharged.map((item) => (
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

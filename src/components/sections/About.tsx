import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import { Card, Kicker, Lead, SectionHeading } from '#/components/ui/primitives'

const principles = [
  {
    n: '01',
    title: 'Your data stays a file',
    body: 'The journal is one SQLite database and a folder of images, both on your disk. You can back it up, copy it to another machine, or open it with any SQLite browser. Nothing is locked in a format only we can read.',
  },
  {
    n: '02',
    title: 'The AI suggests, you decide',
    body: 'Vision extraction fills in a draft. Nothing is written to your journal until you confirm it. An assistant that quietly edits your trade history is worse than no assistant at all.',
  },
  {
    n: '03',
    title: 'Numbers after costs, or not at all',
    body: 'Commissions, ECN fees and locate fees come out before any statistic is shown. A win rate that ignores what the trades cost you is a number that flatters, not one that helps.',
  },
  {
    n: '04',
    title: 'Fast enough to use mid-session',
    body: 'Native Windows app, not a web page in a wrapper. It opens instantly, works with no connection, and every action has a keyboard shortcut, because journaling you skip is journaling that does nothing.',
  },
]

export function About() {
  return (
    <Section id="about" alt>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Reveal>
          <Kicker>About</Kicker>
          <SectionHeading>Why ChartLog exists</SectionHeading>
          <Lead>
            Most journals were built for swing traders and then sold to day traders.
            They want a monthly fee, a cloud account and a browser tab, and they ask you
            to type out a trade you already have a screenshot of.
          </Lead>
          <p className="mt-4 max-w-[640px] text-[17px] text-muted">
            ChartLog started from the opposite end: the screenshot you already take, the
            CSV your broker already gives you, and a model small enough to run on the
            GPU already in your machine. Everything else follows from those three
            things.
          </p>
        </Reveal>

        <RevealGroup className="grid gap-4 sm:grid-cols-2" stagger={0.08}>
          {principles.map((p) => (
            <RevealItem key={p.n}>
              <Card className="h-full">
                <div
                  className="mb-3 font-mono text-[13px] font-bold tracking-widest text-profit"
                  aria-hidden="true"
                >
                  {p.n}
                </div>
                <h3 className="mb-2 text-[16px] font-bold tracking-[-0.01em]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{p.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  )
}

import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import {
  Card,
  CardIcon,
  Kicker,
  Lead,
  SectionHeading,
} from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

const smallCards = [
  {
    icon: '🧭',
    title: '8 edge dimensions',
    body: 'Bucket P&L, win rate and expectancy by cycle, market cap, float, % gain, country, side, day of week and time of day. Field-less trades pool honestly into "Untagged".',
  },
  {
    icon: '📉',
    title: 'Risk & distribution',
    body: 'R-multiple and P&L histograms, underwater (drawdown) curve with max-drawdown callout, win/loss streaks and best/worst days.',
  },
  {
    icon: '💸',
    title: 'True cost tracking',
    body: 'Commissions, ECN/route fees and short-locate fees subtract into a real net P&L. A "cost of doing business" card shows gross → net and where the money goes.',
  },
]

export function Analytics() {
  return (
    <Section id="analytics" alt>
      <Reveal className="text-center">
        <Kicker>Analytics</Kicker>
        <SectionHeading>Find the edge. Name the leak.</SectionHeading>
        <Lead className="mx-auto">
          Every number is computed from your actual trades, after costs. Slice
          performance by the dimensions that matter to momentum traders, not just win
          rate.
        </Lead>
      </Reveal>

      <RevealGroup className="mt-11 grid gap-5 md:grid-cols-2" stagger={0.1}>
        <RevealItem>
          <Card className="flex h-full flex-col">
            <h3 className="mb-2 text-[17px] font-bold tracking-[-0.01em]">
              📊 Dashboard
            </h3>
            <p className="mb-4.5 text-sm text-muted">
              Net P&amp;L, win rate, profit factor, expectancy, avg R and
              period-over-period deltas. Equity curve with drawdown overlay, P&amp;L by
              ticker and by setup, goal tiles and AI insight cards.
            </p>
            <Shot shot={shots.performance} chrome={false} className="mt-auto" />
          </Card>
        </RevealItem>
        <RevealItem>
          <Card className="flex h-full flex-col">
            <h3 className="mb-2 text-[17px] font-bold tracking-[-0.01em]">📑 Reports</h3>
            <p className="mb-4.5 text-sm text-muted">
              The deep-analysis surface: overview, day &amp; time breakdowns,
              win-vs-loss day anatomy, drawdown analysis, side-by-side comparisons and
              tag breakdowns, and every report is linkable.
            </p>
            <Shot shot={shots.reports} chrome={false} className="mt-auto" />
          </Card>
        </RevealItem>
      </RevealGroup>

      <RevealGroup className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {smallCards.map((card) => (
          <RevealItem key={card.title}>
            <Card className="h-full">
              <CardIcon>{card.icon}</CardIcon>
              <h3 className="mb-2 text-[17px] font-bold tracking-[-0.01em]">
                {card.title}
              </h3>
              <p className="text-sm text-muted">{card.body}</p>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}

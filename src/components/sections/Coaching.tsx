import { Reveal } from '#/components/motion/Reveal'
import { Section, Split } from '#/components/ui/Section'
import { Kicker, Lead, SectionHeading, TickList } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

export function Coaching() {
  return (
    <Section id="coaching" alt>
      <Split
        flip
        copy={
          <div>
            <Reveal>
              <Kicker>Process</Kicker>
              <SectionHeading>
                Journaling that changes behavior, not just records it
              </SectionHeading>
              <Lead>
                The point isn't the log, it's the next trade. ChartLog builds review
                into the workflow and measures whether following your rules actually
                pays.
              </Lead>
            </Reveal>
            <TickList
              delay={0.1}
              items={[
                <>
                  <b className="text-ink">Weekly review queue.</b> Unreviewed trades
                  slide in one at a time with their charts; mark reviewed and the next
                  appears.
                </>,
                <>
                  <b className="text-ink">Trade flashcards.</b> Spaced-repetition cards
                  show the chart first: what happened next? Reveal, grade, and your best
                  lessons come back right before you'd forget them.
                </>,
                <>
                  <b className="text-ink">Trading rules checklist.</b> Tick kept or broken
                  per trade, then see the followed-vs-broken P&amp;L gap in dollars.
                </>,
                <>
                  <b className="text-ink">Goals &amp; targets.</b> Daily, weekly and
                  monthly goals on P&amp;L, trade count or win rate, with live progress
                  tiles and calendar dots.
                </>,
                <>
                  <b className="text-ink">Mistake taxonomy.</b> A managed set of
                  mistake tags with a "what each mistake costs you" table.
                </>,
              ]}
            />
          </div>
        }
        media={
          <div className="grid gap-4.5">
            <Reveal y={30}>
              <Shot shot={shots.rules} elevated interactive />
            </Reveal>
            <Reveal delay={0.12} y={30}>
              <Shot shot={shots.flashcards} elevated interactive />
            </Reveal>
          </div>
        }
      />
    </Section>
  )
}

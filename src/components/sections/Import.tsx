import { Reveal } from '#/components/motion/Reveal'
import { Section, Split } from '#/components/ui/Section'
import { Kicker, Lead, SectionHeading, TickList } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

export function Import() {
  return (
    <Section id="import">
      <Split
        copy={
          <div>
            <Reveal>
              <Kicker>Import</Kicker>
              <SectionHeading>Your broker's CSV, imported right</SectionHeading>
              <Lead>
                A three-step wizard turns raw fills into clean round-turn trades,
                scale-ins, flips and partial exits included. Re-import the same file and
                nothing duplicates.
              </Lead>
            </Reveal>
            <TickList
              delay={0.1}
              items={[
                <>
                  <b className="text-ink">DAS Trader fills.</b> Built-in preset.
                  Multi-fill orders are aggregated with average-cost P&amp;L per
                  round-turn.
                </>,
                <>
                  <b className="text-ink">DAS Tickets with fees.</b> Commissions and
                  ECN/route fees import straight onto each trade.
                </>,
                <>
                  <b className="text-ink">Tradervue &amp; closed-trade exports.</b>{' '}
                  One-row-per-trade files are detected automatically.
                </>,
                <>
                  <b className="text-ink">Custom column mapping.</b> Map any CSV once,
                  then save it as a preset. Preview exactly what will be created before
                  committing.
                </>,
                <>
                  <b className="text-ink">Honest edge cases.</b> Open positions are
                  flagged, never mangled, and duplicate fills are skipped by hash.
                </>,
              ]}
            />
          </div>
        }
        media={
          <Reveal delay={0.12} y={30}>
            <Shot shot={shots.import} elevated interactive />
          </Reveal>
        }
      />
    </Section>
  )
}

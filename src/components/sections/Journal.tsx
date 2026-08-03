import { Reveal } from '#/components/motion/Reveal'
import { Section, Split } from '#/components/ui/Section'
import { Kicker, Lead, SectionHeading, TickList } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

export function Journal() {
  return (
    <Section id="journal" alt>
      <Split
        flip
        copy={
          <div>
            <Reveal>
              <Kicker>Log</Kicker>
              <SectionHeading>
                A journal that looks like your trading, not a spreadsheet
              </SectionHeading>
              <Lead>
                Every trade carries its screenshots, P&amp;L, R-multiple, setup, tags,
                mistakes and notes. Browse by day, week or month, and filter by
                anything.
              </Lead>
            </Reveal>
            <TickList
              delay={0.1}
              items={[
                <>
                  <b className="text-ink">Trade cards grouped by day</b> with daily
                  P&amp;L totals, cover chart, and momentum context (float, market cap,
                  % gain, cycle, country).
                </>,
                <>
                  <b className="text-ink">Spreadsheet view.</b> A sortable,
                  inline-editable table with bulk actions, column presets, pagination
                  and one-click CSV export.
                </>,
                <>
                  <b className="text-ink">P&amp;L calendar.</b> A month heatmap colored
                  by profit intensity, with monthly stats and goal-hit dots on
                  winning-process days.
                </>,
                <>
                  <b className="text-ink">Bundles, Ideas, Watchlists &amp; Themes.</b>{' '}
                  Stack multi-timeframe charts, track theses on tickers you didn't
                  trade, and plan tomorrow.
                </>,
                <>
                  <b className="text-ink">Full-screen lightbox</b> with keyboard
                  navigation, timeframe tags (1m to Weekly) and a filmstrip slider.
                </>,
              ]}
            />
          </div>
        }
        media={
          <div className="grid gap-4.5">
            <Reveal y={30}>
              <Shot shot={shots.journal} elevated interactive />
            </Reveal>
            <Reveal delay={0.12} y={30}>
              <Shot shot={shots.calendar} elevated interactive />
            </Reveal>
          </div>
        }
      />
    </Section>
  )
}

import { Reveal } from '#/components/motion/Reveal'
import { Section, Split } from '#/components/ui/Section'
import { Kbd, Kicker, Lead, SectionHeading, TickList } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

export function Capture() {
  return (
    <Section id="capture">
      <Split
        copy={
          <div>
            <Reveal>
              <Kicker>Capture</Kicker>
              <SectionHeading>
                Save the chart in one keystroke.
                <br />
                Tag it later.
              </SectionHeading>
              <Lead>
                Mid-trade is no time for paperwork. ChartLog gets the screenshot out of
                your way instantly, and everything lands in an Inbox you sort when the
                market closes.
              </Lead>
            </Reveal>
            <TickList
              delay={0.1}
              items={[
                <>
                  <b className="text-ink">Global hotkey.</b> Press <Kbd>Ctrl+Alt+J</Kbd>{' '}
                  anywhere, even inside DAS Trader, and the clipboard chart is saved
                  silently.
                </>,
                <>
                  <b className="text-ink">Paste, drag &amp; drop, or watch a folder.</b>{' '}
                  <Kbd>Ctrl+V</Kbd> into the app, drop image files from Explorer, or
                  point ChartLog at a folder it auto-imports from.
                </>,
                <>
                  <b className="text-ink">Auto ticker detection.</b> ChartLog reads the
                  ticker from your trading platform's window title and pre-tags the
                  capture.
                </>,
                <>
                  <b className="text-ink">One-click promote.</b> Turn inbox screenshots
                  into a trade, or into a multi-timeframe bundle by dragging them onto
                  each other.
                </>,
              ]}
            />
          </div>
        }
        media={
          <Reveal delay={0.12} y={30}>
            <Shot shot={shots.inbox} elevated interactive />
          </Reveal>
        }
      />
    </Section>
  )
}

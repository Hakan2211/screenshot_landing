import type { ReactNode } from 'react'
import { Reveal } from '#/components/motion/Reveal'
import { Kbd, TickList, Wrap } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'

/**
 * The page walks through a trader's day: before the bell, during the session,
 * after the close, over time. Every chapter has the same shape (one headline,
 * one sentence, at most three points, one visual) so the page reads calm, and
 * the spacing comes from here rather than from each section inventing its own.
 */
function Chapter({
  id,
  kicker,
  title,
  lead,
  points,
  media,
  flip = false,
}: {
  id: string
  kicker: string
  title: ReactNode
  lead: ReactNode
  points?: Array<ReactNode>
  media: ReactNode
  flip?: boolean
}) {
  return (
    <section id={id} className="py-24 md:py-32">
      <Wrap>
        <div
          className={[
            'grid items-center gap-14 lg:gap-24',
            flip ? 'lg:grid-cols-[1.25fr_1fr]' : 'lg:grid-cols-[1fr_1.25fr]',
          ].join(' ')}
        >
          <Reveal className={['max-w-[460px]', flip ? 'lg:order-2' : ''].join(' ')}>
            <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-profit">
              {kicker}
            </div>
            <h2 className="text-balance text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
              {title}
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">{lead}</p>
            {points ? <TickList items={points} delay={0.1} /> : null}
          </Reveal>
          <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
            {media}
          </Reveal>
        </div>
      </Wrap>
    </section>
  )
}

/** Four plain facts under the hero. */
export function ProofStrip() {
  const facts = [
    ['Local-first', 'No account, no cloud'],
    ['DAS Trader import', 'Fills become round-turn trades'],
    ['AI on your GPU', 'Vision, chat and reviews offline'],
    ['Native Windows app', 'Opens instantly, keyboard-first'],
  ]
  return (
    <div className="mt-24 border-y border-line md:mt-32">
      <Wrap className="grid grid-cols-2 lg:grid-cols-4">
        {facts.map(([title, sub], i) => (
          <div
            key={title}
            className={[
              'px-2 py-7 lg:px-6',
              i > 0 ? 'lg:border-l lg:border-line' : '',
              i % 2 === 1 ? 'border-l border-line lg:border-l' : '',
              i > 1 ? 'border-t border-line lg:border-t-0' : '',
            ].join(' ')}
          >
            <div className="pl-4 text-[15px] font-semibold text-ink lg:pl-0">{title}</div>
            <div className="pl-4 text-[13.5px] text-muted lg:pl-0">{sub}</div>
          </div>
        ))}
      </Wrap>
    </div>
  )
}

export function BeforeTheBell() {
  return (
    <section id="before-the-bell" className="py-24 md:py-32">
      <Wrap>
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-24">
          <div className="max-w-[520px]">
            <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-profit">
              Before the bell
            </div>
            <h2 className="text-balance text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
              Know the tape before you trade it.
            </h2>
          </div>
          <p className="max-w-[480px] text-[17px] leading-relaxed text-muted">
            Open ChartLog at 8:45 and the morning is laid out: where the market is, which
            sectors lead, what's gapping, and what reports this week, next to your own
            watchlist and rules.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="relative mt-14 pb-24 md:mt-16 md:pb-28">
          <div className="w-full lg:w-[86%]">
            <Shot shot={shots.catalysts} chrome={false} natural elevated />
          </div>
          <div className="absolute bottom-0 right-0 w-[70%] sm:w-[46%] lg:w-[40%]">
            <Shot shot={shots.economic} chrome={false} natural elevated />
          </div>
        </Reveal>
      </Wrap>
    </section>
  )
}

export function DuringTheSession() {
  return (
    <Chapter
      id="during-the-session"
      flip
      kicker="During the session"
      title="One keystroke. Back to the trade."
      lead={
        <>
          Press <Kbd>Ctrl</Kbd> <Kbd>Alt</Kbd> <Kbd>J</Kbd> inside DAS and the chart is saved,
          ticker read from the window title. Nothing to type until the close.
        </>
      }
      media={
        <div className="mx-auto flex max-w-[520px] flex-col items-center gap-8">
          <div className="flex items-center gap-3" aria-hidden="true">
            {['Ctrl', 'Alt', 'J'].map((k, i) => (
              <div key={k} className="flex items-center gap-3">
                {i > 0 ? <span className="text-xl text-muted">+</span> : null}
                <span className="grid h-16 min-w-16 place-items-center rounded-xl border border-b-4 border-line bg-card-2 px-5 font-mono text-xl font-semibold text-ink shadow-[0_8px_24px_rgb(0_0_0_/_0.35)]">
                  {k}
                </span>
              </div>
            ))}
          </div>
          <span className="text-2xl text-profit" aria-hidden="true">↓</span>
          <div className="w-full">
            <Shot shot={shots.untagged} chrome={false} natural elevated />
          </div>
        </div>
      }
    />
  )
}

export function AfterTheClose() {
  return (
    <Chapter
      id="after-the-close"
      kicker="After the close"
      title="Your fills become a journal."
      lead="Import your DAS executions and every round-turn becomes a trade with its charts attached, ready to review."
      points={[
        'Scale-ins, flips and partial exits handled',
        'Every number after commissions and fees',
        'Ask the AI coach what today taught you',
      ]}
      media={<Shot shot={shots.journal} elevated />}
    />
  )
}

export function OverTime() {
  return (
    <section id="over-time" className="py-24 md:py-32">
      <Wrap>
        <Reveal className="mx-auto max-w-[640px] text-center">
          <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-profit">
            Over time
          </div>
          <h2 className="text-balance text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            Find the edge. Name the leak.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            Which setups, hours and price ranges pay you, and what breaking each of your
            rules has actually cost.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto mt-16 max-w-[1080px] pb-[22%] md:mt-20">
          <div className="w-[78%]">
            <Shot shot={shots.insights} elevated />
          </div>
          <div className="absolute bottom-0 right-0 w-[56%]">
            <Shot shot={shots.playbook} elevated />
          </div>
        </Reveal>
      </Wrap>
    </section>
  )
}

/** What stays local, and exactly what doesn't. */
export function Private() {
  const cards = [
    {
      title: 'Your journal is a file',
      body: 'One SQLite database and a folder of images on your disk. Back it up, move it, open it with any SQLite tool.',
    },
    {
      title: 'AI runs on your GPU',
      body: 'Vision extraction, chat and reviews run on a local model. Cloud models are opt-in, per feature, with your own key.',
    },
    {
      title: 'What goes online',
      body: "Market data for the Today page, and a daily check for a newer version. Nothing about you or your trades.",
    },
  ]
  return (
    <section id="private" className="border-y border-line bg-bg-2 py-28 md:py-36">
      <Wrap>
        <Reveal className="mx-auto max-w-[640px] text-center">
          <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-profit">
            Private by design
          </div>
          <h2 className="text-balance text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            Local by default.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-[var(--radius-frame)] border border-line bg-card p-8">
                <h3 className="text-[17px] font-bold tracking-[-0.01em]">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  )
}

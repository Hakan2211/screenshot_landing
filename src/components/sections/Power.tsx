import type { ReactNode } from 'react'
import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import {
  Card,
  CardIcon,
  Kbd,
  Kicker,
  Lead,
  SectionHeading,
} from '#/components/ui/primitives'

const cards: Array<{ icon: string; title: string; body: ReactNode }> = [
  {
    icon: '⌘',
    title: 'Command palette',
    body: (
      <>
        <Kbd>Ctrl+K</Kbd> jumps to pages, tickers, trades, bundles and actions
        with fuzzy search. <Kbd>g</Kbd>-chords, <Kbd>/</Kbd> to search, <Kbd>?</Kbd> for
        the cheatsheet.
      </>
    ),
  },
  {
    icon: '🎨',
    title: 'Your look',
    body: 'Dark, dim or light mode; emerald, teal or cyan accents; compact density and font-size options. Green and red are reserved for P&L, always.',
  },
  {
    icon: '💾',
    title: 'Backup & restore',
    body: 'One-click .zip backup of the entire journal (database + images) and full restore. Your data is a SQLite file on your disk, so there is no lock-in, ever.',
  },
  {
    icon: '🧹',
    title: 'Data hygiene',
    body: 'Merge-aware renames for tickers, tags and setups; usage counts; an integrity checker that finds missing or orphaned image files.',
  },
  {
    icon: '🚀',
    title: 'Guided onboarding',
    body: 'A five-step tour with optional sample data gets you journaling in two minutes. A guided AI setup wizard handles the model download end-to-end.',
  },
  {
    icon: '📤',
    title: 'CSV export',
    body: 'Everything you put in comes back out. Full trade export including momentum fields, costs and net P&L.',
  },
]

export function Power() {
  return (
    <Section id="power">
      <Reveal className="text-center">
        <Kicker>Fast &amp; yours</Kicker>
        <SectionHeading>Built like a tool, not a website</SectionHeading>
        <Lead className="mx-auto">
          ChartLog is a native desktop app (Tauri + Rust + SQLite). It opens instantly,
          works offline, and everything has a keyboard shortcut.
        </Lead>
      </Reveal>

      <RevealGroup className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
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

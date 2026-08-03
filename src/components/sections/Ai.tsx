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

const bigCards = [
  {
    title: '✨ Vision extraction',
    body: 'The model reads ticker, side, entry, exit, size and timeframe off each screenshot into a review-gated suggestion. Accept the tags or create a pre-filled draft trade in one click. The AI suggests, you confirm. It never auto-commits.',
    shot: shots.vision,
  },
  {
    title: '💬 Chat with your journal',
    body: '"Where\'s my edge?" The assistant queries your real stats and trades through tools, so the numbers it quotes are the same ones the dashboard renders. It can even look at your screenshots mid-conversation. Conversations are saved locally.',
    shot: shots.chat,
  },
  {
    title: '📝 AI daily & weekly reviews',
    body: 'One click writes a structured review of any day or week: what worked, what broke, rule adherence, one focus for tomorrow. A morning digest carries yesterday\'s lesson into today\'s plan. Edit, regenerate, keep the history.',
    shot: shots.review,
  },
  {
    title: '🧠 Edge coach & auto-classification',
    body: 'Insight cards mine your stats for the biggest gaps: best setup, costliest mistake, rules-broken bleed. The coach then narrates patterns found in your own trade notes. A "suggest from chart" button classifies setups against your taxonomy.',
    shot: shots.coach,
  },
]

const smallCards = [
  {
    icon: '🖥️',
    title: 'Built-in model manager',
    body: 'Hardware scan recommends a model tier for your VRAM (4B → 27B). Verified, resumable downloads; start/stop the local server with one click or auto-start with the app.',
  },
  {
    icon: '📦',
    title: 'Bring your own GGUF',
    body: 'Models you already have (LM Studio folders are auto-scanned) run on ChartLog\'s built-in runtime, and vision models get paired with their projector automatically.',
  },
  {
    icon: '🔐',
    title: 'Private by design',
    body: 'Local models mean nothing leaves your machine. Cloud is opt-in per feature, keys live in Windows Credential Manager, and cloud batch jobs always ask before uploading.',
  },
]

export function Ai() {
  return (
    <Section id="ai">
      <Reveal className="text-center">
        <Kicker>Local AI</Kicker>
        <SectionHeading>
          An AI coach that runs on <span className="text-profit">your</span> GPU
        </SectionHeading>
        <Lead className="mx-auto">
          ChartLog ships a built-in local runtime (llama.cpp) with a guided setup
          wizard. Download a vision model once and every AI feature works fully
          offline. Already run LM Studio or Ollama? ChartLog auto-detects them. Prefer
          a cloud model? Bring your own API key. Your choice, per feature.
        </Lead>
      </Reveal>

      <RevealGroup className="mt-11 grid gap-5 md:grid-cols-2" stagger={0.09}>
        {bigCards.map((card) => (
          <RevealItem key={card.title}>
            <Card className="flex h-full flex-col">
              <h3 className="mb-2 text-[17px] font-bold tracking-[-0.01em]">
                {card.title}
              </h3>
              <p className="mb-4.5 text-sm text-muted">{card.body}</p>
              {/* mt-auto keeps the frames on a common baseline across the row */}
              <Shot shot={card.shot} chrome={false} className="mt-auto" />
            </Card>
          </RevealItem>
        ))}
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

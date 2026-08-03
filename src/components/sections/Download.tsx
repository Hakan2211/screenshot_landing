import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import { Button, Kicker, Lead, SectionHeading } from '#/components/ui/primitives'
import { JOIN_URL, MEMBER_DOWNLOAD_URL } from '#/data/links'

const requirements = [
  { label: 'Windows 10 / 11', detail: '64-bit' },
  { label: 'Works offline', detail: 'Runs with no internet once installed' },
  { label: 'Local AI (optional)', detail: 'NVIDIA/AMD GPU · 4–24 GB VRAM tiers' },
  { label: 'Cloud AI (optional)', detail: 'Bring your own API key' },
]

export function Download() {
  const reduced = useReducedMotion()

  return (
    <Section id="download">
      <Reveal>
        <div className="relative overflow-hidden rounded-[20px] border border-brand/35 bg-gradient-to-b from-card-2 to-card p-8 text-center shadow-[inset_0_0_80px_rgb(5_150_105_/_0.10)] sm:p-11">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-1/2 h-[200%]"
            style={{
              background:
                'radial-gradient(500px 220px at 50% 40%, rgba(5,150,105,0.14), transparent 70%)',
            }}
            animate={reduced ? undefined : { opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative">
            <Kicker>Get ChartLog</Kicker>
            <SectionHeading>Your journal. Your machine. Your edge.</SectionHeading>
            <Lead className="mx-auto">
              Included with every yearly BullBearz membership. Members download it
              from their account — it installs in seconds.
            </Lead>

            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <Button href={JOIN_URL} size="lg">
                Join BullBearz Yearly
              </Button>
              <Button href={MEMBER_DOWNLOAD_URL} size="lg" variant="ghost">
                ⬇ Member download
              </Button>
            </div>
            <p className="mt-2.5 text-[13px] text-muted">
              Version 0.1 · ~5.5 MB installer
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-6 text-[13.5px] text-muted">
              {requirements.map((req) => (
                <span key={req.label}>
                  <b className="block text-sm text-ink">{req.label}</b>
                  {req.detail}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Button, Wrap } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { shots } from '#/data/shots'
import { JOIN_URL, MEMBER_DOWNLOAD_URL } from '#/data/links'

/**
 * One promise, one honest CTA, and the product, visible without scrolling.
 *
 * Nothing here starts at opacity 0: the page is prerendered, so an entrance
 * animation would ship an invisible hero until the JavaScript arrives. The only
 * motion is the screenshot settling from a slight tilt as you scroll.
 */
export function Hero() {
  const reduced = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.3], [6, 0])

  return (
    <section id="top" className="relative overflow-hidden pt-20 md:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[38%] h-[70%]"
        style={{
          background:
            'radial-gradient(700px 320px at 50% 30%, rgba(5,150,105,0.18), transparent 70%)',
        }}
      />

      <Wrap className="relative text-center">
        <a
          href="#before-the-bell"
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/[0.08] px-3.5 py-1.5 text-[13px] font-semibold text-profit transition-colors hover:bg-brand/15"
        >
          New in 0.2 · Pre-market brief <span aria-hidden="true">→</span>
        </a>

        <h1 className="mx-auto max-w-[900px] text-balance text-[clamp(38px,6vw,68px)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          Your whole trading day,
          <br className="hidden sm:block" /> in one journal.
        </h1>

        <p className="mx-auto mt-6 max-w-[620px] text-[18px] leading-relaxed text-dim">
          A pre-market brief before the bell. One-keystroke capture during the session.
          An AI coach on your own GPU after the close.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={JOIN_URL} size="lg">
            Get ChartLog with BullBearz
          </Button>
          <Button href={MEMBER_DOWNLOAD_URL} size="lg" variant="ghost">
            Member? Download
          </Button>
        </div>
        <p className="mt-4 text-[13px] text-muted">
          Included with BullBearz Yearly · Windows 10/11 · v0.2
        </p>
      </Wrap>

      <div ref={frameRef} className="relative mx-auto mt-14 max-w-[1240px] px-6 [perspective:1600px]">
        <motion.div style={reduced ? undefined : { rotateX, transformOrigin: 'center top' }}>
          <Shot shot={shots.today} elevated priority />
        </motion.div>
      </div>
    </section>
  )
}

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Button, WifiOff, Wrap } from '#/components/ui/primitives'
import { Shot } from '#/components/ui/Shot'
import { EASE_OUT } from '#/components/motion/Reveal'
import { shots } from '#/data/shots'

export function Hero() {
  const reduced = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)

  // The hero screenshot settles from a slight backward tilt as you scroll past it.
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })
  const rotateX = useTransform(scrollYProgress, [0, 0.35], [7, 0])
  const scale = useTransform(scrollYProgress, [0, 0.35], [0.96, 1])

  const rise = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
  }

  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-24 text-center">
      {/* ambient glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-20%] -top-[40%] h-[130%]"
        style={{
          background:
            'radial-gradient(600px 300px at 50% 30%, rgba(5,150,105,0.16), transparent 70%), radial-gradient(900px 500px at 80% 36%, rgba(56,189,248,0.06), transparent 70%)',
        }}
        animate={reduced ? undefined : { opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Wrap className="relative">
        <motion.div
          initial={reduced ? false : 'hidden'}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.div variants={rise} className="mb-6">
            {/* Two-part badge: the claim earns its place by being falsifiable. */}
            <span className="inline-flex items-center overflow-hidden rounded-full border border-brand/35 bg-brand/[0.08] text-[13px] font-semibold">
              <span className="flex items-center gap-1.5 self-stretch bg-brand/20 py-1.5 pl-3 pr-3 text-profit">
                <WifiOff className="size-3.5" />
                Offline
              </span>
              <span className="py-1.5 pl-3 pr-4 text-dim">
                Works with the wifi off. <span className="text-profit">Even the AI.</span>
              </span>
            </span>
          </motion.div>

          <motion.h1
            variants={rise}
            className="mx-auto mb-5 max-w-[960px] text-balance text-[clamp(34px,5.2vw,56px)] font-extrabold leading-[1.08] tracking-[-0.03em]"
          >
            The screenshot-first trading journal
            <br className="hidden md:block" />{' '}
            <span className="text-profit">with an AI coach on your own GPU</span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="mx-auto mb-8 max-w-[640px] text-[19px] text-muted"
          >
            One keystroke saves the chart while the trade is still live. Tag it after
            the close, import your broker fills, and let ChartLog show you exactly where
            your edge is and where it leaks.
          </motion.p>

          <motion.div
            variants={rise}
            className="mb-3.5 flex flex-wrap justify-center gap-3.5"
          >
            <Button href="#download" size="lg">
              ⬇ Download for Windows
            </Button>
            <Button href="#features" size="lg" variant="ghost">
              See every feature
            </Button>
          </motion.div>

          <motion.p variants={rise} className="text-[13px] text-muted">
            Included with BullBearz · Windows 10/11 · No cloud, no telemetry.{' '}
            <b className="text-ink">Optional</b> local AI runs on your GPU.
          </motion.p>
        </motion.div>

        <div
          ref={frameRef}
          className="mx-auto mt-13 max-w-[980px] [perspective:1400px]"
        >
          <motion.div
            style={reduced ? undefined : { rotateX, scale, transformOrigin: 'center top' }}
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT }}
          >
            <Shot shot={shots.hero} elevated priority />
          </motion.div>
        </div>
      </Wrap>
    </section>
  )
}

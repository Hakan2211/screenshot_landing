import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Button, Logo, Wrap } from '#/components/ui/primitives'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [stuck, setStuck] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setStuck(y > 12))

  return (
    <motion.header
      className="sticky top-0 z-50 backdrop-blur-xl"
      animate={{
        backgroundColor: stuck ? 'rgba(11,17,32,0.82)' : 'rgba(11,17,32,0)',
        borderBottomColor: stuck ? 'rgba(34,49,78,1)' : 'rgba(34,49,78,0)',
      }}
      transition={{ duration: 0.25 }}
      style={{ borderBottomWidth: 1, borderBottomStyle: 'solid' }}
    >
      <Wrap className="flex h-16 items-center gap-7">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.01em]"
        >
          <span className="grid size-[34px] place-items-center rounded-[10px] bg-gradient-to-br from-brand to-brand-2 text-white shadow-[0_4px_14px_rgb(5_150_105_/_0.35)]">
            <Logo className="size-[19px]" />
          </span>
          ChartLog
        </a>

        <nav className="ml-auto hidden gap-7 text-sm text-muted sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#download" size="sm" className="ml-auto sm:ml-7">
          Download
        </Button>
      </Wrap>
    </motion.header>
  )
}

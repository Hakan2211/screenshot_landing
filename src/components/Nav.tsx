import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Button, Logo, Wrap } from '#/components/ui/primitives'
import { JOIN_URL, MEMBER_DOWNLOAD_URL } from '#/data/links'

const links = [
  { href: '#before-the-bell', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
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
      <Wrap className="flex h-16 items-center gap-8">
        <a href="#top" className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.01em]">
          <span className="grid size-[32px] place-items-center rounded-[9px] bg-gradient-to-br from-brand to-brand-2 text-white">
            <Logo className="size-[18px]" />
          </span>
          ChartLog
        </a>

        <nav className="ml-auto hidden gap-8 text-sm text-muted md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="py-1 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 md:ml-0">
          <Button href={MEMBER_DOWNLOAD_URL} size="sm" variant="ghost" className="hidden sm:inline-flex">
            Member download
          </Button>
          <Button href={JOIN_URL} size="sm">
            Get ChartLog
          </Button>
        </div>
      </Wrap>
    </motion.header>
  )
}

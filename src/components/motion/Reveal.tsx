import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export const EASE_OUT = [0.16, 1, 0.3, 1] as const

/**
 * Scroll-reveal primitives.
 *
 * These are opacity-based, so a half-applied animation means invisible content.
 * `useReducedMotion()` reports false on the first render and only flips after
 * its media-query effect runs — by which point Motion has already written
 * `opacity: 0` inline. Simply dropping the animation props would leave that
 * style stranded, so the reduced path instead *drives the element to visible*.
 */

type RevealProps = {
  children: ReactNode
  /** Seconds to wait before this element starts. */
  delay?: number
  /** Travel distance in px. */
  y?: number
  as?: 'div' | 'section' | 'li' | 'span'
  className?: string
}

const VISIBLE = { opacity: 1, y: 0 }

/** Fade + rise once, the first time the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  as = 'div',
  className,
}: RevealProps) {
  const reduced = useReducedMotion()
  // Every branch renders the same prop shape; the cast keeps `as` polymorphic
  // without widening every caller into a union.
  const Tag = motion[as] as typeof motion.div

  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      animate={reduced ? VISIBLE : undefined}
      whileInView={reduced ? undefined : VISIBLE}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -80px 0px' }}
      transition={reduced ? { duration: 0 } : { duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  )
}

/**
 * Parent that walks its `<RevealItem>` children in on a stagger.
 * Use for lists and card grids where a single group fade reads as flat.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: 'div' | 'ul' | 'section'
}) {
  const reduced = useReducedMotion()
  const Tag = motion[as] as typeof motion.div

  return (
    <Tag
      className={className}
      initial={reduced ? false : 'hidden'}
      // Under reduced motion the group jumps straight to `show`, which
      // propagates to every RevealItem child.
      animate={reduced ? 'show' : undefined}
      whileInView={reduced ? undefined : 'show'}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -60px 0px' }}
      variants={{
        hidden: {},
        show: {
          transition: reduced
            ? { duration: 0 }
            : { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </Tag>
  )
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
}

// Same variant names so parent propagation still works — both just resolve visible.
const staticItemVariants = {
  hidden: { ...VISIBLE, transition: { duration: 0 } },
  show: { ...VISIBLE, transition: { duration: 0 } },
}

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'span'
}) {
  const reduced = useReducedMotion()
  const Tag = motion[as] as typeof motion.div

  return (
    <Tag className={className} variants={reduced ? staticItemVariants : itemVariants}>
      {children}
    </Tag>
  )
}

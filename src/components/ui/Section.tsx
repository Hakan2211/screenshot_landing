import type { ReactNode } from 'react'
import { Wrap } from '#/components/ui/primitives'

export function Section({
  id,
  alt = false,
  children,
  className,
}: {
  id?: string
  /** Slightly lighter band with hairline rules — alternates down the page. */
  alt?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={[
        'py-24',
        alt ? 'border-y border-line bg-bg-2' : '',
        className ?? '',
      ].join(' ')}
    >
      <Wrap>{children}</Wrap>
    </section>
  )
}

/** Two-column copy + media layout. `flip` puts the media on the left. */
export function Split({
  flip = false,
  copy,
  media,
}: {
  flip?: boolean
  copy: ReactNode
  media: ReactNode
}) {
  return (
    <div
      className={[
        'grid items-center gap-8 lg:gap-14',
        flip ? 'lg:grid-cols-[1.15fr_1fr]' : 'lg:grid-cols-[1fr_1.15fr]',
      ].join(' ')}
    >
      <div className={flip ? 'lg:order-2' : ''}>{copy}</div>
      <div className={flip ? 'lg:order-1' : ''}>{media}</div>
    </div>
  )
}

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Shot as ShotMeta } from '#/data/shots'
import { shotUrl } from '#/data/shotFiles'
import { EASE_OUT } from '#/components/motion/Reveal'

type ShotProps = {
  shot: ShotMeta
  /** Show the fake window title bar. Off for the small in-card frames. */
  chrome?: boolean
  /** Bigger drop shadow — used for the hero and section-level frames. */
  elevated?: boolean
  /** Lift slightly on hover. */
  interactive?: boolean
  className?: string
  /** Load eagerly — only for the hero, which is above the fold. */
  priority?: boolean
  /** Keep the image's own aspect ratio (single-card captures) instead of 16:10. */
  natural?: boolean
}

/**
 * A 16:10 app-window frame around one screenshot.
 *
 * If no file has been delivered for this id yet, the frame renders a labeled
 * hatched placeholder naming the file it's waiting for. That keeps the page
 * presentable — and self-documenting — before a single image exists.
 */
export function Shot({
  shot,
  chrome = true,
  elevated = false,
  interactive = false,
  className,
  priority = false,
  natural = false,
}: ShotProps) {
  const src = shotUrl(shot.id)
  const [loaded, setLoaded] = useState(false)
  const reduced = useReducedMotion()

  return (
    <motion.figure
      className={[
        'overflow-hidden rounded-[var(--radius-frame)] border border-line bg-card',
        elevated ? 'shadow-[var(--shadow-frame)]' : '',
        className ?? '',
      ].join(' ')}
      whileHover={interactive && !reduced ? { y: -4 } : undefined}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {chrome && (
        <div className="flex items-center gap-1.5 border-b border-line bg-bg-2 px-3.5 py-2.5">
          <i className="block size-2.5 rounded-full bg-[#3c4f75]" />
          <i className="block size-2.5 rounded-full bg-[#2c3d5e]" />
          <i className="block size-2.5 rounded-full bg-[#2c3d5e]" />
        </div>
      )}

      <div className={['relative bg-bg-2', natural ? 'min-h-24' : 'aspect-[16/10]'].join(' ')}>
        {!loaded && (
          <div
            className="hatch absolute inset-0 grid place-items-center px-4 text-center"
            aria-hidden={src ? 'true' : undefined}
          >
            <div>
              <div className="text-sm font-semibold tracking-wide text-muted">
                {shot.label}
              </div>
              <div className="mt-1 font-mono text-xs text-muted/70">
                {shot.id}.png
              </div>
            </div>
          </div>
        )}

        {src && (
          <img
            src={src}
            alt={shot.alt}
            width={natural ? undefined : 1600}
            height={natural ? undefined : 1000}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            // An image cached or already decoded before hydration never fires
            // onLoad, so catch that case when the ref attaches.
            ref={(el) => {
              if (el?.complete) setLoaded(true)
            }}
            onLoad={() => setLoaded(true)}
            className={[
              natural
                ? 'block h-auto w-full transition-opacity duration-500'
                : 'size-full object-cover object-top transition-opacity duration-500',
              loaded ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          />
        )}
      </div>
    </motion.figure>
  )
}

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { RevealGroup, RevealItem } from '#/components/motion/Reveal'

export function Wrap({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={['mx-auto w-full max-w-[1120px] px-6', className ?? ''].join(' ')}>
      {children}
    </div>
  )
}

type ButtonProps = {
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg' | 'sm'
  children: ReactNode
} & AnchorHTMLAttributes<HTMLAnchorElement>

const buttonSizes = {
  sm: 'px-4 py-2 text-sm rounded-[10px]',
  md: 'px-5 py-2.5 text-[15px] rounded-[10px]',
  lg: 'px-7 py-3.5 text-base rounded-xl',
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2.5 font-semibold border transition-[background-color,border-color,transform,box-shadow] duration-150 cursor-pointer'
  const variants = {
    primary:
      'border-transparent bg-brand text-white shadow-[var(--shadow-brand)] hover:bg-[#0aa672] hover:-translate-y-px',
    ghost:
      'border-line bg-white/[0.02] text-ink hover:border-muted hover:bg-white/[0.04]',
  }

  return (
    <a
      className={[base, buttonSizes[size], variants[variant], className ?? ''].join(' ')}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 text-[12.5px] font-bold uppercase tracking-[0.12em] text-profit">
      {children}
    </div>
  )
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 text-[clamp(26px,3.4vw,38px)] font-extrabold leading-[1.15] tracking-[-0.02em]">
      {children}
    </h2>
  )
}

export function Lead({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={['max-w-[640px] text-[17px] text-muted', className ?? ''].join(' ')}>
      {children}
    </p>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="whitespace-nowrap rounded-md border border-b-2 border-line bg-card-2 px-1.5 py-px font-mono text-[12.5px] text-ink">
      {children}
    </kbd>
  )
}

/**
 * Emerald-ticked feature list. Each line staggers in as the list scrolls into view.
 */
export function TickList({
  items,
  delay = 0,
}: {
  items: Array<ReactNode>
  delay?: number
}) {
  return (
    <RevealGroup as="ul" className="mt-6 grid list-none gap-3 p-0" delay={delay}>
      {items.map((item, i) => (
        <RevealItem
          key={i}
          as="li"
          className="flex items-start gap-3 text-[15px] text-dim"
        >
          <span
            className="mt-0.5 grid size-[22px] flex-none place-items-center rounded-[7px] bg-brand/15 text-[13px] font-extrabold text-profit"
            aria-hidden="true"
          >
            ✓
          </span>
          <span>{item}</span>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={[
        'rounded-[var(--radius-frame)] border border-line bg-card p-7',
        className ?? '',
      ].join(' ')}
    >
      {children}
    </div>
  )
}

export function CardIcon({ children }: { children: ReactNode }) {
  return (
    <div
      className="mb-4 grid size-[42px] place-items-center rounded-xl bg-brand/15 text-xl text-profit"
      aria-hidden="true"
    >
      {children}
    </div>
  )
}

/** Wifi icon with a slash through it. Used by the hero's offline badge. */
export function WifiOff({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 3l18 18" />
      <path d="M10.7 5.1a15 15 0 0 1 10.4 4.3" />
      <path d="M2.9 9.4a15 15 0 0 1 3.9-2.7" />
      <path d="M5.9 12.6a10 10 0 0 1 2.3-1.6" />
      <path d="M14.9 10.4a10 10 0 0 1 3.2 2.2" />
      <path d="M9 16.1a5 5 0 0 1 6 0" />
      <path d="M12 20h.01" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 5v14M9 8H7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2M15 3v18M15 6h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2" />
    </svg>
  )
}

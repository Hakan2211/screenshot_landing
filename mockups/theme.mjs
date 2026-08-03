/** Design tokens — kept in sync with src/styles.css by hand. */
export const T = {
  bg: '#0b1120',
  bg2: '#0f172a',
  card: '#111c31',
  card2: '#16233c',
  line: '#22314e',
  line2: '#2b3a5c',
  ink: '#e6edf7',
  dim: '#c3d0e4',
  muted: '#94a6c0',
  faint: '#6c7f9c',
  brand: '#059669',
  brand2: '#047857',
  profit: '#34d399',
  loss: '#f87171',
  amber: '#fbbf24',
}

/** Deterministic PRNG so every re-render produces identical screenshots. */
export function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export const money = (n, { sign = true, dp = 2 } = {}) => {
  const v = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: dp,
    maximumFractionDigits: dp,
  })
  const s = n < 0 ? '-' : sign ? '+' : ''
  return `${s}$${v}`
}

export const pnlClass = (n) => (n >= 0 ? 'pnl-up' : 'pnl-down')

/**
 * Outbound links to BullBearz, the trading community ChartLog ships with.
 *
 * ChartLog is not sold separately — the installer lives behind the member area,
 * so both CTAs point at BullBearz rather than at a file on this site.
 *
 * TODO: replace BULLBEARZ_ORIGIN with the real production origin.
 */
const BULLBEARZ_ORIGIN = 'https://bullbearz.com'

/** Membership plans. Where a visitor without an account starts. */
export const JOIN_URL = `${BULLBEARZ_ORIGIN}/pricing`

/** Gated download page. Members only — redirects to login when signed out. */
export const MEMBER_DOWNLOAD_URL = `${BULLBEARZ_ORIGIN}/download`

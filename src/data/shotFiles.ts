/**
 * Resolves screenshot ids to bundled asset URLs at build time.
 *
 * Anything dropped into `src/assets/shots/` is picked up by this glob — in dev
 * immediately, in a build with a content hash for caching. Ids with no file
 * resolve to `undefined`, which is what makes `<Shot>` fall back to its
 * placeholder instead of firing a 404.
 */
const files = import.meta.glob('../assets/shots/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const byId = new Map<string, string>(
  Object.entries(files).map(([path, url]) => [
    path.replace(/^.*\//, '').replace(/\.\w+$/, ''),
    url,
  ]),
)

export function shotUrl(id: string): string | undefined {
  return byId.get(id)
}

/** Ids that currently have a file — handy for a build-time coverage check. */
export function deliveredShotIds(): Array<string> {
  return [...byId.keys()].sort()
}

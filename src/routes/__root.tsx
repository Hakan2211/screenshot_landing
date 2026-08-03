import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'
import { shotUrl } from '#/data/shotFiles'

const TITLE = 'ChartLog · Screenshot-first trading journal with a local AI coach'
const DESCRIPTION =
  'ChartLog is a Windows trading journal for day traders. Capture chart screenshots in one keystroke, import your broker CSVs, find your edge with deep analytics, and get coached by an AI that runs 100% on your own machine.'

/**
 * Set VITE_SITE_URL (e.g. https://chartlog.app) at build time, because social crawlers
 * reject relative og:image URLs. Without it the tags are still emitted, just
 * relative, which is fine for local development.
 */
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')
const absolute = (path: string) =>
  SITE_URL && path.startsWith('/') ? SITE_URL + path : path

// Social preview uses the hero shot once it has been delivered.
const ogImage = shotUrl('hero-dashboard')
const socialMeta = ogImage
  ? [
      { property: 'og:image', content: absolute(ogImage) },
      { property: 'og:image:width', content: '1600' },
      { property: 'og:image:height', content: '1000' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: absolute(ogImage) },
    ]
  : [{ name: 'twitter:card', content: 'summary' }]

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0b1120' },
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'ChartLog' },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      ...(SITE_URL ? [{ property: 'og:url', content: SITE_URL }] : []),
      { name: 'twitter:title', content: TITLE },
      { name: 'twitter:description', content: DESCRIPTION },
      ...socialMeta,
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {import.meta.env.DEV && (
          <TanStackDevtools
            config={{ position: 'bottom-right' }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        )}
        <Scripts />
      </body>
    </html>
  )
}

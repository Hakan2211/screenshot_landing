import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    // Prerender to static HTML. This is a marketing site with no server
    // functions, so baking it out means dist/client can be served by any
    // static host — no serverless runtime, and the SEO meta from __root.tsx
    // lands in the HTML crawlers actually read.
    tanstackStart({ prerender: { enabled: true, crawlLinks: true } }),
    viteReact(),
  ],
})

export default config

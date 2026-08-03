import { createFileRoute } from '@tanstack/react-router'
import { Nav } from '#/components/Nav'
import { Hero } from '#/components/Hero'
import { Capture } from '#/components/sections/Capture'
import { Journal } from '#/components/sections/Journal'
import { Import } from '#/components/sections/Import'
import { Analytics } from '#/components/sections/Analytics'
import { Ai } from '#/components/sections/Ai'
import { Coaching } from '#/components/sections/Coaching'
import { Power } from '#/components/sections/Power'
import { Features } from '#/components/sections/Features'
import { Pricing } from '#/components/sections/Pricing'
import { About } from '#/components/sections/About'
import { Download } from '#/components/sections/Download'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/')({ component: Landing })

function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Capture />
        <Journal />
        <Import />
        <Analytics />
        <Ai />
        <Coaching />
        <Power />
        <Features />
        <Pricing />
        <About />
        <Download />
      </main>
      <Footer />
    </>
  )
}

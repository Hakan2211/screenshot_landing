import { createFileRoute } from '@tanstack/react-router'
import { Nav } from '#/components/Nav'
import { Hero } from '#/components/Hero'
import {
  AfterTheClose,
  BeforeTheBell,
  DuringTheSession,
  OverTime,
  Private,
  ProofStrip,
} from '#/components/sections/Day'
import { AllFeatures, Faq, Pricing } from '#/components/sections/Pricing'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/')({ component: Landing })

/** The page follows a trader's day: plan → capture → review → improve, then the deal. */
function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProofStrip />
        <BeforeTheBell />
        <DuringTheSession />
        <AfterTheClose />
        <OverTime />
        <Private />
        <Pricing />
        <Faq />
        <AllFeatures />
      </main>
      <Footer />
    </>
  )
}

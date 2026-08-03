import { Reveal, RevealGroup, RevealItem } from '#/components/motion/Reveal'
import { Section } from '#/components/ui/Section'
import { Kicker, SectionHeading } from '#/components/ui/primitives'
import { featureGroups } from '#/data/features'

export function Features() {
  return (
    <Section id="features" alt>
      <Reveal className="text-center">
        <Kicker>The complete list</Kicker>
        <SectionHeading>Every feature in ChartLog</SectionHeading>
      </Reveal>

      <div className="mt-10 grid gap-x-7 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {featureGroups.map((group) => (
          <Reveal key={group.group} className="break-inside-avoid">
            <h3 className="mb-3 text-[12.5px] font-bold uppercase tracking-[0.1em] text-muted">
              {group.group}
            </h3>
            <RevealGroup as="ul" className="grid list-none gap-2 p-0" stagger={0.04}>
              {group.items.map((item) => (
                <RevealItem
                  key={item}
                  as="li"
                  className="flex items-start gap-2.5 text-sm text-dim"
                >
                  <span className="font-extrabold text-profit" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

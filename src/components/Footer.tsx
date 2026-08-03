import { Logo, Wrap } from '#/components/ui/primitives'

export function Footer() {
  return (
    <footer className="border-t border-line py-9 text-[13.5px] text-muted">
      <Wrap className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-2.5 text-[15px] font-bold text-ink">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-white">
            <Logo className="size-[15px]" />
          </span>
          ChartLog · Trade. Review. Improve.
        </div>
        <div>Local-first trading journal for Windows. Your data stays yours.</div>
      </Wrap>
    </footer>
  )
}

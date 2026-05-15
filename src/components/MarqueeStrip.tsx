type MarqueeStripProps = {
  items: string[]
}

export function MarqueeStrip({ items }: MarqueeStripProps) {
  if (!items.length) return null

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink py-3.5 text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent sm:w-32" />
      <div className="flex w-max gap-14 fl-marquee-animate">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-14" aria-hidden={dup === 1 ? true : undefined}>
            {items.map((t) => (
              <span
                key={`${dup}-${t}`}
                className="flex shrink-0 items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-white/40"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_14px_rgba(34,197,94,0.85)]"
                  aria-hidden
                />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

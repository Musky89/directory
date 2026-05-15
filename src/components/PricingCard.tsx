type PricingCardProps = {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlighted?: boolean
  ctaLabel?: string
  className?: string
  planBadge?: string
  planBadgeTone?: 'primary' | 'amber' | 'yellow'
  checkTone?: 'primary' | 'neutral'
  ctaVariant?: 'solid' | 'outline'
}

export function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  highlighted,
  ctaLabel = 'Get started',
  className = '',
  planBadge,
  planBadgeTone = 'primary',
  checkTone = 'primary',
  ctaVariant,
}: PricingCardProps) {
  const resolvedCta = ctaVariant ?? (price === 'R0' ? 'outline' : 'solid')

  const badgeClass =
    planBadgeTone === 'amber'
      ? 'bg-amber/15 text-ink ring-1 ring-amber/25'
      : planBadgeTone === 'yellow'
        ? 'bg-yellow-100 text-ink ring-1 ring-yellow-200/80'
        : 'bg-primary/10 text-primary-dark ring-1 ring-primary/15'

  const checkClass =
    checkTone === 'primary'
      ? 'bg-gradient-to-br from-primary/15 to-primary/5 text-primary ring-1 ring-primary/15'
      : 'bg-surface-2 text-subtle ring-1 ring-border'

  return (
    <div
      className={[
        'group relative flex flex-col overflow-hidden rounded-[1.5rem] border bg-surface p-7 shadow-md ring-1 ring-black/[0.02] transition duration-300 hover:-translate-y-1 hover:shadow-xl',
        highlighted
          ? 'border-primary/40 shadow-glow-primary ring-2 ring-primary/15'
          : 'border-border hover:border-primary/20',
        className,
      ].join(' ')}
    >
      {highlighted && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/[0.07] to-transparent" />
      )}
      {planBadge && (
        <span className={`relative mb-3 inline-flex w-fit rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${badgeClass}`}>
          {planBadge}
        </span>
      )}
      <p className="relative font-display text-xl font-bold tracking-tight text-ink">{name}</p>
      <p className="relative mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <p className="relative mt-8 flex items-baseline gap-1">
        <span className="font-display text-4xl font-extrabold tracking-tight text-ink">{price}</span>
        {price === 'R0' ? (
          <span className="text-sm font-semibold text-subtle">/month</span>
        ) : (
          <span className="text-sm font-semibold text-subtle">{period}</span>
        )}
      </p>
      <ul className="relative mt-7 flex flex-1 flex-col gap-3.5 text-[14px] text-muted">
        {features.map((f) => (
          <li key={f} className="flex gap-3">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${checkClass}`}>
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span className="font-medium text-ink/90">{f}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={[
          'relative mt-9 w-full rounded-2xl py-3.5 text-sm font-extrabold transition duration-200',
          resolvedCta === 'solid'
            ? 'fl-btn-primary'
            : 'border border-border bg-surface text-ink shadow-sm hover:border-primary/30 hover:bg-surface-2',
        ].join(' ')}
      >
        {ctaLabel}
      </button>
    </div>
  )
}

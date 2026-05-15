type PricingCardProps = {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlighted?: boolean
  ctaLabel?: string
  className?: string
  /** Small label above title, e.g. “Verified” */
  planBadge?: string
  /** Visual tone for plan badge */
  planBadgeTone?: 'primary' | 'amber' | 'yellow'
  /** Use green checks vs neutral checks */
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
      ? 'bg-amber/20 text-charcoal'
      : planBadgeTone === 'yellow'
        ? 'bg-yellow-100 text-charcoal'
        : 'bg-primary/10 text-primary-dark'

  const checkClass =
    checkTone === 'primary'
      ? 'bg-primary/10 text-primary'
      : 'bg-page text-charcoal/45'

  return (
    <div
      className={[
        'relative flex flex-col rounded-2xl border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-float',
        highlighted ? 'border-primary ring-2 ring-primary/20' : 'border-border-ui hover:border-primary/25',
        className,
      ].join(' ')}
    >
      {planBadge && (
        <span className={`mb-2 inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badgeClass}`}>
          {planBadge}
        </span>
      )}
      <p className="font-display text-lg font-bold text-charcoal">{name}</p>
      <p className="mt-2 text-sm text-charcoal/65">{description}</p>
      <p className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-4xl font-extrabold tracking-tight text-charcoal">{price}</span>
        {price === 'R0' ? (
          <span className="text-sm font-semibold text-charcoal/45">/month</span>
        ) : (
          <span className="text-sm font-semibold text-charcoal/45">{period}</span>
        )}
      </p>
      <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-charcoal/75">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${checkClass}`}>
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            {f}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={[
          'mt-8 w-full rounded-xl py-3 text-sm font-bold transition',
          resolvedCta === 'solid'
            ? 'bg-primary text-white shadow-sm hover:bg-primary-dark'
            : 'border border-border-ui bg-white text-charcoal hover:border-primary/35 hover:bg-page',
        ].join(' ')}
      >
        {ctaLabel}
      </button>
    </div>
  )
}

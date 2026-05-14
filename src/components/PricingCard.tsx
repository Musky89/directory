type PricingCardProps = {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlighted?: boolean
  ctaLabel?: string
  className?: string
}

export function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  highlighted,
  ctaLabel = 'Choose plan',
  className = '',
}: PricingCardProps) {
  return (
    <div
      className={[
        'relative flex flex-col rounded-2xl border p-6 shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-float',
        highlighted
          ? 'border-trust bg-white ring-2 ring-trust/20'
          : 'border-border bg-white hover:border-trust/25',
        className,
      ].join(' ')}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-charcoal shadow-sm">
          Most popular
        </span>
      )}
      <p className="font-display text-lg font-bold text-charcoal">{name}</p>
      <p className="mt-2 text-sm text-charcoal/65">{description}</p>
      <p className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-4xl font-extrabold tracking-tight text-charcoal">{price}</span>
        {price !== 'R0' && <span className="text-sm font-medium text-charcoal/50">{period}</span>}
      </p>
      <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-charcoal/75">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-trust">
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
          'mt-8 w-full rounded-xl py-3 text-sm font-semibold transition',
          highlighted
            ? 'bg-trust text-white shadow-sm hover:bg-trust-dark'
            : 'border border-border bg-cream text-charcoal hover:border-trust/40 hover:bg-white',
        ].join(' ')}
      >
        {ctaLabel}
      </button>
    </div>
  )
}

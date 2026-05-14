type TrustBadgeProps = {
  variant: 'verified' | 'emergency' | 'response' | 'reviews'
  label?: string
  className?: string
}

export function TrustBadge({ variant, label, className = '' }: TrustBadgeProps) {
  if (variant === 'verified') {
    return (
      <span
        className={[
          'inline-flex items-center gap-1 rounded-full border border-trust/20 bg-mint px-2.5 py-1 text-xs font-semibold text-trust',
          className,
        ].join(' ')}
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        Verified
      </span>
    )
  }

  if (variant === 'emergency') {
    return (
      <span
        className={[
          'inline-flex items-center gap-1 rounded-full border border-amber/30 bg-amber/15 px-2.5 py-1 text-xs font-semibold text-charcoal',
          className,
        ].join(' ')}
      >
        <svg className="h-3.5 w-3.5 text-amber-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Emergency
      </span>
    )
  }

  if (variant === 'response') {
    return (
      <span
        className={[
          'inline-flex max-w-full items-center gap-1 truncate rounded-full border border-border bg-cream px-2.5 py-1 text-xs font-medium text-charcoal/70',
          className,
        ].join(' ')}
      >
        <svg className="h-3.5 w-3.5 shrink-0 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="truncate">{label ?? 'Fast response'}</span>
      </span>
    )
  }

  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full bg-charcoal px-2.5 py-1 text-xs font-semibold text-white',
        className,
      ].join(' ')}
    >
      {label ?? 'Top rated'}
    </span>
  )
}

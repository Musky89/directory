type DashboardMetricProps = {
  label: string
  value: string | number
  hint?: string
  trend?: 'up' | 'down' | 'neutral'
  trendLabel?: string
  className?: string
}

export function DashboardMetric({
  label,
  value,
  hint,
  trend,
  trendLabel,
  className = '',
}: DashboardMetricProps) {
  const trendColor =
    trend === 'up' ? 'text-trust' : trend === 'down' ? 'text-red-600' : 'text-charcoal/45'

  return (
    <div
      className={[
        'rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:border-trust/20 hover:shadow-card',
        className,
      ].join(' ')}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/45">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold tracking-tight text-charcoal">{value}</p>
      {hint && <p className="mt-1 text-sm text-charcoal/55">{hint}</p>}
      {trendLabel && (
        <p className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
          {trend === 'up' && (
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          )}
          {trend === 'down' && (
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          )}
          {trendLabel}
        </p>
      )}
    </div>
  )
}

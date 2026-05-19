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
    trend === 'up' ? 'text-primary' : trend === 'down' ? 'text-red-600' : 'text-subtle'

  return (
    <div
      className={[
        'group relative overflow-hidden rounded-[1.35rem] border border-border bg-surface p-6 shadow-md ring-1 ring-black/[0.02] transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg',
        className,
      ].join(' ')}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/[0.06] opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
      <p className="relative text-[11px] font-extrabold uppercase tracking-[0.12em] text-subtle">{label}</p>
      <p className="relative mt-2 font-display text-3xl font-bold tracking-tight text-ink">{value}</p>
      {hint && <p className="relative mt-1 text-sm text-muted">{hint}</p>}
      {trendLabel && (
        <p className={`relative mt-4 inline-flex items-center gap-1 text-xs font-bold ${trendColor}`}>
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

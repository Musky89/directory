import { Link } from 'react-router-dom'
import type { Category } from '../data/mockData'

type CategoryCardProps = {
  category: Category
  className?: string
}

const accent: Record<string, string> = {
  plumber: 'from-sky-500/15 to-trust/20',
  electrician: 'from-amber-500/20 to-charcoal/10',
  handyman: 'from-trust/25 to-mint',
  carpenter: 'from-amber-900/15 to-border',
  painter: 'from-fuchsia-500/10 to-sky-400/15',
  appliance: 'from-teal-500/15 to-mint',
  gate: 'from-charcoal/15 to-trust/15',
  roof: 'from-slate-600/20 to-sky-300/10',
  waterproof: 'from-stone-500/15 to-trust/10',
  aircon: 'from-blue-500/15 to-cyan-400/10',
}

export function CategoryCard({ category, className = '' }: CategoryCardProps) {
  const grad = accent[category.id] ?? 'from-mint to-cream'

  return (
    <Link
      to={`/search?category=${category.slug}`}
      className={[
        'group relative overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-card transition duration-300',
        'hover:-translate-y-0.5 hover:border-trust/25 hover:shadow-float',
        className,
      ].join(' ')}
    >
      <div
        className={[
          'pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-90 blur-2xl transition duration-500 group-hover:scale-110',
          grad,
        ].join(' ')}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-charcoal">{category.shortLabel}</p>
          <p className="mt-1 text-sm text-charcoal/55">Browse pros</p>
        </div>
        <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-mint/80 text-trust transition group-hover:bg-trust group-hover:text-white">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

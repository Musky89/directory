import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { categories } from '../data/mockData'
import type { Urgency } from '../data/mockData'

function categoryIdFromParam(category: string | null): string {
  if (!category) return 'all'
  const c = categories.find((x) => x.slug === category.toLowerCase())
  return c?.id ?? 'all'
}

export function SearchToolbar() {
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const initialCategory = useMemo(() => categoryIdFromParam(params.get('category')), [params])
  const initialLoc = params.get('location') ?? ''
  const initialUrgency = (params.get('urgency') as Urgency | null) ?? 'today'

  const [categoryId, setCategoryId] = useState(initialCategory)
  const [location, setLocation] = useState(initialLoc)
  const [urgency, setUrgency] = useState<Urgency>(initialUrgency)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = new URLSearchParams(params)
    if (location.trim()) next.set('location', location.trim())
    else next.delete('location')

    if (urgency) next.set('urgency', urgency)
    else next.delete('urgency')

    if (categoryId === 'all') next.delete('category')
    else {
      const cat = categories.find((c) => c.id === categoryId)
      if (cat) next.set('category', cat.slug)
    }

    navigate({ pathname: '/search', search: next.toString() })
  }

  return (
    <div className="border-b border-white/10 bg-navy-deep">
      <form
        onSubmit={onSubmit}
        className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6 lg:px-8"
      >
        <label className="sr-only" htmlFor="what-fix">
          What needs fixing?
        </label>
        <select
          id="what-fix"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="min-h-[48px] flex-1 rounded-xl border border-white/10 bg-white px-3 text-sm font-medium text-charcoal outline-none ring-2 ring-transparent focus:ring-primary/40"
        >
          <option value="all">What needs fixing?</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name.replace(/s$/, '')}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="where-fix">
          Where?
        </label>
        <input
          id="where-fix"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Where?"
          className="min-h-[48px] flex-1 rounded-xl border border-white/10 bg-white px-3 text-sm font-medium text-charcoal outline-none ring-2 ring-transparent placeholder:text-charcoal/40 focus:ring-primary/40"
        />

        <label className="sr-only" htmlFor="urgency-fix">
          Urgency
        </label>
        <select
          id="urgency-fix"
          value={urgency}
          onChange={(e) => setUrgency(e.target.value as Urgency)}
          className="min-h-[48px] w-full rounded-xl border border-white/10 bg-white px-3 text-sm font-medium text-charcoal outline-none ring-2 ring-transparent focus:ring-primary/40 sm:max-w-[200px]"
        >
          <option value="emergency">Emergency</option>
          <option value="today">Today</option>
          <option value="week">This week</option>
        </select>

        <button
          type="submit"
          className="min-h-[48px] shrink-0 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark sm:px-8"
        >
          Update
        </button>
      </form>
    </div>
  )
}

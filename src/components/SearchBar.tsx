import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

type SearchBarProps = {
  variant?: 'hero' | 'compact'
  defaultService?: string
  defaultLocation?: string
  className?: string
}

export function SearchBar({
  variant = 'hero',
  defaultService = '',
  defaultLocation = '',
  className = '',
}: SearchBarProps) {
  const navigate = useNavigate()
  const [service, setService] = useState(defaultService)
  const [location, setLocation] = useState(defaultLocation)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (service.trim()) params.set('q', service.trim())
    if (location.trim()) params.set('location', location.trim())
    navigate(`/search?${params.toString()}`)
  }

  const isHero = variant === 'hero'

  return (
    <form
      onSubmit={onSubmit}
      className={[
        isHero
          ? 'rounded-2xl border border-border bg-white p-2 shadow-float sm:p-2.5'
          : 'flex flex-col gap-2 rounded-xl border border-border bg-white p-2 shadow-sm sm:flex-row sm:items-stretch',
        className,
      ].join(' ')}
    >
      {isHero ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="svc">
            What do you need?
          </label>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M21 21l-4.35-4.35M10 18a8 8 0 110-16 8 8 0 010 16z"
                />
              </svg>
            </span>
            <input
              id="svc"
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="Plumber, electrician, handyman…"
              className="w-full rounded-xl border border-transparent bg-cream/50 py-3.5 pl-12 pr-4 text-[15px] text-charcoal outline-none ring-trust/30 transition placeholder:text-charcoal/40 focus:bg-white focus:ring-2"
            />
          </div>
          <label className="sr-only" htmlFor="loc">
            Where?
          </label>
          <div className="relative flex-1 sm:max-w-[240px] lg:max-w-xs">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
                />
                <circle cx="12" cy="10" r="2.5" fill="currentColor" className="text-charcoal/40" />
              </svg>
            </span>
            <input
              id="loc"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Suburb or city"
              className="w-full rounded-xl border border-transparent bg-cream/50 py-3.5 pl-12 pr-4 text-[15px] text-charcoal outline-none ring-trust/30 transition placeholder:text-charcoal/40 focus:bg-white focus:ring-2"
            />
          </div>
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-trust px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-trust-dark active:scale-[0.99] sm:px-7"
          >
            Search
            <svg className="h-4 w-4 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      ) : (
        <>
          <label className="sr-only" htmlFor="svc-c">
            What do you need?
          </label>
          <input
            id="svc-c"
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder="Service or trade"
            className="min-h-[44px] flex-1 rounded-lg border border-transparent bg-cream/60 px-3 py-2 text-sm outline-none ring-trust/25 focus:bg-white focus:ring-2"
          />
          <label className="sr-only" htmlFor="loc-c">
            Where?
          </label>
          <input
            id="loc-c"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="min-h-[44px] flex-1 rounded-lg border border-transparent bg-cream/60 px-3 py-2 text-sm outline-none ring-trust/25 focus:bg-white focus:ring-2 sm:max-w-[200px]"
          />
          <button
            type="submit"
            className="rounded-lg bg-trust px-4 py-2 text-sm font-semibold text-white transition hover:bg-trust-dark"
          >
            Search
          </button>
        </>
      )}
    </form>
  )
}

import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ProviderCard } from '../components/ProviderCard'
import { SearchBar } from '../components/SearchBar'
import { TrustBadge } from '../components/TrustBadge'
import { categories, getCategoryById, providers, type Provider } from '../data/mockData'

type ResponseFilter = 'any' | 'fast' | 'same_day'

function categorySlugToId(slug: string | null): string | null {
  if (!slug) return null
  const c = categories.find((x) => x.slug === slug.toLowerCase())
  return c?.id ?? null
}

function matchesResponse(p: Provider, f: ResponseFilter) {
  if (f === 'any') return true
  const t = p.responseTime.toLowerCase()
  if (f === 'same_day') return t.includes('same day')
  if (f === 'fast') {
    return /\b(15|20|25|30)\s*min\b/i.test(p.responseTime) || t.includes('within 45 min')
  }
  return true
}

export function SearchResultsPage() {
  const [params] = useSearchParams()
  const qParam = params.get('q') ?? ''
  const locParam = params.get('location') ?? ''
  const catParam = categorySlugToId(params.get('category'))

  const [categoryId, setCategoryId] = useState<string | 'all'>(catParam ?? 'all')
  const [minRating, setMinRating] = useState(0)
  const [emergencyOnly, setEmergencyOnly] = useState(false)
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [responseFilter, setResponseFilter] = useState<ResponseFilter>('any')

  const filtered = useMemo(() => {
    const loc = locParam.trim().toLowerCase()
    const q = qParam.trim().toLowerCase()

    return providers.filter((p) => {
      if (categoryId !== 'all' && p.categoryId !== categoryId) return false
      if (p.rating < minRating) return false
      if (emergencyOnly && !p.emergency) return false
      if (verifiedOnly && !p.verified) return false
      if (!matchesResponse(p, responseFilter)) return false

      if (loc) {
        const inArea =
          p.city.toLowerCase().includes(loc) ||
          p.areasServed.some((a) => a.toLowerCase().includes(loc))
        if (!inArea) return false
      }

      if (q) {
        const cat = getCategoryById(p.categoryId)
        const blob = [p.name, p.description, ...(p.services || []), cat?.name ?? '']
          .join(' ')
          .toLowerCase()
        if (!blob.includes(q)) return false
      }

      return true
    })
  }, [categoryId, minRating, emergencyOnly, verifiedOnly, responseFilter, locParam, qParam])

  return (
    <div className="min-h-screen bg-cream">
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <SearchBar
            key={`${qParam}-${locParam}`}
            variant="compact"
            defaultService={qParam}
            defaultLocation={locParam}
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">Search results</h1>
            <p className="mt-1 text-sm text-charcoal/60">
              {filtered.length} pro{filtered.length === 1 ? '' : 's'} match your filters
              {locParam ? ` near ${locParam}` : ''}
              {qParam ? ` for “${qParam}”` : ''}.
            </p>
          </div>
          <Link to="/" className="text-sm font-semibold text-trust hover:underline">
            ← Back home
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/45">Filters</p>
              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:flex-wrap">
                <label className="flex min-w-[160px] flex-1 flex-col gap-1.5 text-sm">
                  <span className="font-medium text-charcoal/70">Category</span>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value as typeof categoryId)}
                    className="rounded-xl border border-border bg-cream/60 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                  >
                    <option value="all">All categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex min-w-[160px] flex-1 flex-col gap-1.5 text-sm">
                  <span className="font-medium text-charcoal/70">Minimum rating</span>
                  <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    className="rounded-xl border border-border bg-cream/60 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                  >
                    <option value={0}>Any rating</option>
                    <option value={4}>4+ stars</option>
                    <option value={4.5}>4.5+ stars</option>
                    <option value={4.8}>4.8+ stars</option>
                  </select>
                </label>

                <label className="flex min-w-[160px] flex-1 flex-col gap-1.5 text-sm">
                  <span className="font-medium text-charcoal/70">Response time</span>
                  <select
                    value={responseFilter}
                    onChange={(e) => setResponseFilter(e.target.value as ResponseFilter)}
                    className="rounded-xl border border-border bg-cream/60 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                  >
                    <option value="any">Any</option>
                    <option value="fast">Fast (≤ about 45 min)</option>
                    <option value="same_day">Same day</option>
                  </select>
                </label>

                <div className="flex min-w-[200px] flex-1 flex-col justify-end gap-3 rounded-xl border border-dashed border-border bg-cream/40 px-3 py-3 sm:flex-row sm:items-center">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal/75">
                    <input
                      type="checkbox"
                      checked={emergencyOnly}
                      onChange={(e) => setEmergencyOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-border text-trust focus:ring-trust"
                    />
                    Emergency available
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-charcoal/75">
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-border text-trust focus:ring-trust"
                    />
                    Verified only
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <p className="text-xs text-charcoal/45">Showing cards with WhatsApp as primary CTA</p>
              <div className="hidden sm:flex gap-2">
                <TrustBadge variant="verified" />
                <TrustBadge variant="emergency" />
              </div>
            </div>

            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {filtered.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mt-10 rounded-2xl border border-border bg-white p-10 text-center shadow-sm">
                <p className="font-display text-lg font-bold text-charcoal">No matches yet</p>
                <p className="mt-2 text-sm text-charcoal/60">Try widening filters or searching a nearby suburb.</p>
                <Link
                  to="/search"
                  className="mt-6 inline-flex rounded-full bg-trust px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Reset search
                </Link>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
              <div className="border-b border-border bg-mint/40 px-4 py-3">
                <p className="text-sm font-bold text-charcoal">Map</p>
                <p className="text-xs text-charcoal/55">Visual preview — integrations come later.</p>
              </div>
              <div className="relative h-[280px] bg-gradient-to-br from-charcoal/[0.04] via-cream to-mint/50 sm:h-[320px] lg:h-[calc(100vh-12rem)] lg:min-h-[360px] lg:max-h-[520px]">
                <div className="absolute inset-6 rounded-2xl border border-border/80 bg-white/60 backdrop-blur-[2px]" />
                <svg className="absolute inset-0 h-full w-full opacity-[0.45]" viewBox="0 0 400 400" aria-hidden="true">
                  <path
                    d="M40 320c60-40 120-20 180 10s100 30 160-20"
                    stroke="#127C56"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeOpacity="0.35"
                  />
                  <path
                    d="M60 80c80 40 140-20 220 20s80 100 40 160"
                    stroke="#111827"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeOpacity="0.12"
                  />
                  {filtered.slice(0, 5).map((p, i) => {
                    const x = 80 + (i % 3) * 100 + (i * 13) % 40
                    const y = 100 + Math.floor(i / 3) * 90 + (i * 17) % 30
                    return <circle key={p.id} cx={x} cy={y} r="7" fill="#127C56" fillOpacity="0.55" />
                  })}
                </svg>
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 p-3 shadow-md ring-1 ring-border">
                  <p className="text-xs font-semibold text-charcoal">Pins show approximate service areas</p>
                  <p className="mt-1 text-[11px] text-charcoal/55">Tap WhatsApp on a card to chat instantly.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

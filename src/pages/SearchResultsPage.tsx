import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SearchResultRow } from '../components/SearchResultRow'
import { SearchToolbar } from '../components/SearchToolbar'
import { UrgentHelpBar } from '../components/UrgentHelpBar'
import {
  categories,
  getCategoryById,
  getProviderTrustTags,
  providers,
  type Provider,
  type Urgency,
} from '../data/mockData'

function categorySlugToId(slug: string | null): string | null {
  if (!slug) return null
  const c = categories.find((x) => x.slug === slug.toLowerCase())
  return c?.id ?? null
}

function matchesUrgencyParam(p: Provider, u: Urgency | null) {
  if (!u || u === 'week') return true
  if (u === 'emergency') return p.emergency
  if (u === 'today') return p.availableToday !== false
  return true
}

export function SearchResultsPage() {
  const [params] = useSearchParams()
  const qParam = params.get('q') ?? ''
  const locParam = params.get('location') ?? ''
  const catParam = categorySlugToId(params.get('category'))
  const urgency = (params.get('urgency') as Urgency | null) ?? 'today'

  const [categoryId, setCategoryId] = useState<string | 'all'>(catParam ?? 'all')
  const [availToday, setAvailToday] = useState(true)
  const [availTomorrow, setAvailTomorrow] = useState(false)
  const [ratingMin, setRatingMin] = useState(0)
  const [responseCap, setResponseCap] = useState<'any' | '15' | '30'>('any')
  const [verifyId, setVerifyId] = useState(false)
  const [verifyPhotos, setVerifyPhotos] = useState(false)
  const [verifyInsurance, setVerifyInsurance] = useState(false)
  const [maxCallout, setMaxCallout] = useState(1500)

  const filtered = useMemo(() => {
    const loc = locParam.trim().toLowerCase()
    const q = qParam.trim().toLowerCase()

    let list = providers.filter((p) => {
      if (categoryId !== 'all' && p.categoryId !== categoryId) return false
      if (p.rating < ratingMin) return false
      if (!matchesUrgencyParam(p, urgency)) return false

      if (availToday && p.availableToday === false) return false
      if (availTomorrow && !p.availableTomorrow) return false

      if (responseCap === '15' && (p.responseMinutes == null || p.responseMinutes > 15)) return false
      if (responseCap === '30' && (p.responseMinutes == null || p.responseMinutes > 30)) return false

      const tags = getProviderTrustTags(p).map((t) => t.toLowerCase())
      if (verifyId && !tags.some((t) => t.includes('id'))) return false
      if (verifyPhotos && !tags.some((t) => t.includes('photo'))) return false
      if (verifyInsurance && !tags.some((t) => t.includes('insurance'))) return false

      if (p.calloutMax != null && p.calloutMax > maxCallout) return false

      if (loc) {
        const inArea =
          p.city.toLowerCase().includes(loc) || p.areasServed.some((a) => a.toLowerCase().includes(loc))
        if (!inArea) return false
      }

      if (q) {
        const cat = getCategoryById(p.categoryId)
        const blob = [p.name, p.description, ...(p.services || []), cat?.name ?? '', p.subtitle ?? '']
          .join(' ')
          .toLowerCase()
        if (!blob.includes(q)) return false
      }

      return true
    })

    list = [...list].sort((a, b) => {
      const bm = Number(b.bestMatch) - Number(a.bestMatch)
      if (bm !== 0) return bm
      return b.rating - a.rating
    })

    return list
  }, [
    categoryId,
    ratingMin,
    locParam,
    qParam,
    urgency,
    availToday,
    availTomorrow,
    responseCap,
    verifyId,
    verifyPhotos,
    verifyInsurance,
    maxCallout,
  ])

  const cat = categoryId === 'all' ? null : getCategoryById(categoryId)
  const headingCount = filtered.length
  const headingLabel = cat ? cat.name.toLowerCase() : 'pros'
  const headingPlace = locParam || 'your area'

  return (
    <div className="min-h-screen bg-gradient-to-b from-page to-surface-2/40 pb-32">
      <SearchToolbar />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {headingCount} trusted {headingLabel} available near {headingPlace}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-semibold text-muted shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Sorted by best match
              </span>
              <button type="button" className="font-bold text-primary transition hover:text-primary-dark">
                Why these results?
              </button>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold text-muted shadow-sm transition hover:border-primary/25 hover:text-ink"
          >
            ← Home
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
          <aside className="h-fit space-y-8 rounded-[1.5rem] border border-border bg-surface/90 p-6 shadow-lg shadow-black/[0.04] ring-1 ring-black/[0.02] backdrop-blur-sm lg:sticky lg:top-28">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Availability</p>
              <div className="mt-4 space-y-3 text-[14px] font-semibold text-ink/90">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={availToday}
                    onChange={(e) => setAvailToday(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  Available today
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={availTomorrow}
                    onChange={(e) => setAvailTomorrow(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  Available tomorrow
                </label>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Rating</p>
              <div className="mt-4 space-y-3 text-[14px] font-semibold text-ink/90">
                {[
                  { v: 4.5, l: '4.5+' },
                  { v: 4, l: '4.0+' },
                  { v: 3, l: '3.0+' },
                ].map((x) => (
                  <label key={x.v} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="rating"
                      checked={ratingMin === x.v}
                      onChange={() => setRatingMin(x.v)}
                      className="h-4 w-4 border-border text-primary focus:ring-primary"
                    />
                    {x.l}
                  </label>
                ))}
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="rating"
                    checked={ratingMin === 0}
                    onChange={() => setRatingMin(0)}
                    className="h-4 w-4 border-border text-primary focus:ring-primary"
                  />
                  Any
                </label>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Response time</p>
              <div className="mt-4 space-y-3 text-[14px] font-semibold text-ink/90">
                {[
                  { v: '15' as const, l: 'Under 15 min' },
                  { v: '30' as const, l: 'Under 30 min' },
                  { v: 'any' as const, l: 'Any' },
                ].map((x) => (
                  <label key={x.v} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="resp"
                      checked={responseCap === x.v}
                      onChange={() => setResponseCap(x.v)}
                      className="h-4 w-4 border-border text-primary focus:ring-primary"
                    />
                    {x.l}
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Verification</p>
              <div className="mt-4 space-y-3 text-[14px] font-semibold text-ink/90">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={verifyId}
                    onChange={(e) => setVerifyId(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  ID checked
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={verifyPhotos}
                    onChange={(e) => setVerifyPhotos(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  Work photos verified
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={verifyInsurance}
                    onChange={(e) => setVerifyInsurance(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  Insurance verified
                </label>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Max call-out (guide)</p>
              <input
                type="range"
                min={200}
                max={1500}
                step={50}
                value={maxCallout}
                onChange={(e) => setMaxCallout(Number(e.target.value))}
                className="mt-3 w-full accent-primary"
              />
              <p className="mt-2 text-xs font-semibold text-muted">Up to R{maxCallout}</p>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Category</p>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value as typeof categoryId)}
                className="mt-4 w-full rounded-2xl border border-border bg-surface-2 px-3 py-2.5 text-sm font-bold text-ink shadow-inner-soft outline-none ring-0 focus:ring-4 focus:ring-primary/15"
              >
                <option value="all">All</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          <div className="space-y-5">
            {filtered.map((p: Provider) => (
              <SearchResultRow key={p.id} provider={p} />
            ))}

            {filtered.length === 0 && (
              <div className="rounded-[1.5rem] border border-border bg-surface p-12 text-center shadow-lg">
                <p className="font-display text-xl font-bold text-ink">No matches</p>
                <p className="mt-2 text-sm text-muted">Try loosening filters or searching a nearby suburb.</p>
                <Link to="/search" className="mt-8 inline-flex rounded-full fl-btn-primary !px-8 !py-3 !text-sm">
                  Reset
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <UrgentHelpBar />
    </div>
  )
}

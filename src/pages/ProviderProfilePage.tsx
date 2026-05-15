import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ReviewCard } from '../components/ReviewCard'
import { getCategoryById, getProviderBySlug, providerThumbUrl } from '../data/mockData'

function waLink(num: string) {
  return `https://wa.me/${num.replace(/\D/g, '')}`
}

function telLink(num: string) {
  return `tel:${num.replace(/\s/g, '')}`
}

type TabKey = 'overview' | 'services' | 'photos' | 'reviews' | 'about'

export function ProviderProfilePage() {
  const { slug } = useParams()
  const provider = slug ? getProviderBySlug(slug) : undefined
  const [tab, setTab] = useState<TabKey>('overview')

  if (!provider) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-charcoal">Profile not found</h1>
        <p className="mt-2 text-charcoal/60">That listing isn’t in this prototype dataset.</p>
        <Link to="/search" className="mt-6 inline-block font-bold text-primary hover:underline">
          Back to results
        </Link>
      </div>
    )
  }

  const cat = getCategoryById(provider.categoryId)
  const heroImg = provider.heroImageUrl ?? providerThumbUrl(provider)
  const callout =
    provider.calloutMin != null && provider.calloutMax != null
      ? `R${provider.calloutMin} – R${provider.calloutMax}`
      : 'Quote on inspection'
  const respond =
    provider.responseMinutes != null
      ? `Responds in ${provider.responseMinutes} min`
      : provider.responseTime

  const tabs: { id: TabKey; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'services', label: 'Services' },
    { id: 'photos', label: 'Work photos' },
    { id: 'reviews', label: `Reviews (${provider.reviewCount})` },
    { id: 'about', label: 'About' },
  ]

  const bullets =
    provider.verificationBullets ??
    (provider.verified
      ? ['ID & address verified', 'Business details checked', 'Reviews moderated', 'Report listings if needed']
      : ['Listing submitted', 'Verification in progress'])

  return (
    <div className="bg-page pb-24">
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy-mid to-navy pb-10 pt-5 text-white sm:pb-12 sm:pt-6">
        <div className="fixlocal-dots-dark absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-deep/80 to-transparent" />
        <p
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[clamp(3.5rem,14vw,10rem)] font-black uppercase tracking-tighter text-white/[0.05]"
        >
          Verified
        </p>
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <Link to="/search" className="inline-flex items-center gap-2 text-sm font-bold text-white/70 transition hover:text-white">
            <span aria-hidden="true">←</span> Back to results
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/15"
            >
              Share
            </button>
            <button
              type="button"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/15"
            >
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-12 mx-auto max-w-7xl px-4 sm:-mt-16 sm:px-6 lg:px-10">
        <section className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl ring-1 ring-black/[0.04]">
          <div className="grid gap-6 p-6 lg:grid-cols-[320px_1fr_320px] lg:items-start lg:p-8">
            <div className="overflow-hidden rounded-2xl ring-1 ring-border">
              <img src={heroImg} alt="" className="aspect-[4/5] w-full object-cover sm:aspect-[3/4] lg:h-full lg:min-h-[360px]" loading="lazy" />
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                {provider.availableToday !== false && (
                  <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-primary-dark">Available today</span>
                )}
                {provider.verified && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary-dark">Verified</span>
                )}
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{provider.name}</h1>
              <p className="mt-2 text-lg text-charcoal/65">{provider.subtitle ?? `${cat?.name ?? 'Pro'} in ${provider.city}`}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 font-bold text-charcoal">
                  <svg className="h-4 w-4 text-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {provider.rating.toFixed(1)} ({provider.reviewCount} reviews)
                </span>
                <span className="inline-flex items-center gap-2 text-charcoal/60">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {respond}
                </span>
              </div>

              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-charcoal/60">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
                </svg>
                <span>{provider.areasServed.join(', ')}</span>
                {provider.distanceKm != null && (
                  <span className="rounded-full bg-page px-2 py-0.5 text-xs font-bold text-charcoal/55">{provider.distanceKm} km from you</span>
                )}
              </p>

              <p className="mt-5 font-display text-xl font-extrabold text-charcoal">Call-out from {callout}</p>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <a
                  href={waLink(provider.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp py-3.5 text-sm font-extrabold text-white shadow-sm hover:brightness-105"
                >
                  WhatsApp
                </a>
                <a
                  href={telLink(provider.phone)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-extrabold text-charcoal hover:border-primary/35"
                >
                  Call
                </a>
                <button
                  type="button"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-extrabold text-charcoal hover:border-primary/35"
                >
                  Request quote
                </button>
              </div>
            </div>

            <aside className="rounded-2xl border border-border bg-page p-5">
              <p className="font-display text-base font-bold text-charcoal">Why people trust {provider.name.split(' ')[0]}</p>
              <ul className="mt-4 space-y-3 text-sm text-charcoal/75">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-0.5 text-primary">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border border-border bg-white p-3 text-xs leading-relaxed text-charcoal/60">
                No unresolved complaints on file. If something goes wrong, we help you escalate fairly.
              </div>
              <button type="button" className="mt-4 text-sm font-bold text-primary hover:underline">
                How verification works
              </button>
            </aside>
          </div>

            <div className="border-t border-border bg-surface-2/50 px-4 sm:px-8">
            <div className="flex gap-1 overflow-x-auto py-3 sm:gap-2">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={[
                    'whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-extrabold transition duration-300',
                    tab === t.id
                      ? 'bg-gradient-to-b from-navy to-navy-mid text-white shadow-lg ring-1 ring-white/10'
                      : 'text-muted hover:bg-surface hover:text-ink',
                  ].join(' ')}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 border-t border-border p-6 sm:p-8 lg:grid-cols-[1fr_1fr_320px]">
            {tab === 'overview' && (
              <>
                <div>
                  <h2 className="font-display text-lg font-bold text-charcoal">About</h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{provider.description}</p>
                  <h3 className="mt-8 font-display text-base font-bold text-charcoal">Areas we serve</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{provider.areasServed.join(' · ')}</p>
                  <h3 className="mt-8 font-display text-base font-bold text-charcoal">Business hours</h3>
                  <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-white">
                    {provider.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4 px-4 py-3 text-sm">
                        <span className="font-semibold text-charcoal">{h.day}</span>
                        <span className="text-charcoal/60">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-8 font-display text-base font-bold text-charcoal">Payment methods</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{provider.paymentMethods ?? 'Cash, EFT'}</p>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-charcoal">Services</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {provider.services.map((s) => (
                      <span key={s} className="rounded-full border border-border bg-page px-3 py-1 text-sm font-semibold text-charcoal/70">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-bold text-charcoal">Work photos</h2>
                    <button type="button" className="text-sm font-bold text-primary hover:underline">
                      View all
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {(provider.workPhotoUrls ?? [providerThumbUrl(provider), providerThumbUrl(provider), providerThumbUrl(provider)]).map(
                      (src, i) => (
                        <img key={i} src={src} alt="" className="aspect-square rounded-xl object-cover ring-1 ring-border" loading="lazy" />
                      ),
                    )}
                  </div>
                </div>

                <aside className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-charcoal">Price guide</h2>
                  <ul className="mt-4 space-y-3 text-sm">
                    {(provider.priceGuide ?? [
                      { label: 'Typical call-out', range: callout },
                      { label: 'Standard repair', range: 'Quoted on site' },
                    ]).map((row) => (
                      <li key={row.label} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                        <span className="text-charcoal/65">{row.label}</span>
                        <span className="font-bold text-charcoal">{row.range}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-charcoal/50">Prices vary by time, access and complexity.</p>
                </aside>
              </>
            )}

            {tab === 'services' && (
              <div className="lg:col-span-2">
                <h2 className="font-display text-lg font-bold text-charcoal">Services</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {provider.services.map((s) => (
                    <span key={s} className="rounded-full border border-border bg-page px-3 py-1.5 text-sm font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {tab === 'photos' && (
              <div className="lg:col-span-3">
                <h2 className="font-display text-lg font-bold text-charcoal">Work photos</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {(provider.workPhotoUrls ?? [providerThumbUrl(provider)]).map((src, i) => (
                    <img key={i} src={src} alt="" className="aspect-[4/3] rounded-2xl object-cover ring-1 ring-border" loading="lazy" />
                  ))}
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div className="grid gap-4 lg:col-span-3 lg:grid-cols-2">
                {provider.reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            )}

            {tab === 'about' && (
              <div className="lg:col-span-3">
                <h2 className="font-display text-lg font-bold text-charcoal">About</h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal/70">{provider.description}</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

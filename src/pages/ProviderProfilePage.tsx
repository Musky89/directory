import { Link, useParams } from 'react-router-dom'
import { ReviewCard } from '../components/ReviewCard'
import { TrustBadge } from '../components/TrustBadge'
import { getCategoryById, getProviderBySlug } from '../data/mockData'

function waLink(num: string) {
  return `https://wa.me/${num.replace(/\D/g, '')}`
}

function telLink(num: string) {
  return `tel:${num.replace(/\s/g, '')}`
}

export function ProviderProfilePage() {
  const { slug } = useParams()
  const provider = slug ? getProviderBySlug(slug) : undefined

  if (!provider) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-charcoal">Profile not found</h1>
        <p className="mt-2 text-charcoal/60">That listing doesn’t exist in this prototype dataset.</p>
        <Link to="/search" className="mt-6 inline-block font-semibold text-trust hover:underline">
          Back to search
        </Link>
      </div>
    )
  }

  const cat = getCategoryById(provider.categoryId)
  const [c1, c2, c3] = provider.galleryColors

  return (
    <div className="bg-cream pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-charcoal/55">
          <Link to="/" className="hover:text-trust">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/search" className="hover:text-trust">
            Search
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal/80">{provider.name}</span>
        </nav>

        <section className="mt-6 overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-float">
          <div
            className="relative h-40 sm:h-48"
            style={{
              background: `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`,
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.4),transparent_50%)]" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 sm:left-8 sm:right-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-white/85">{cat?.name}</p>
                <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
                  {provider.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-charcoal shadow-sm">
                    <svg className="h-3.5 w-3.5 text-amber" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {provider.rating.toFixed(1)} · {provider.reviewCount} reviews
                  </span>
                  <span className="rounded-full bg-black/25 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    Based in {provider.city}
                  </span>
                  {provider.verified && <TrustBadge variant="verified" className="bg-white/95" />}
                  {provider.emergency && <TrustBadge variant="emergency" className="bg-white/95" />}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:gap-8 sm:p-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-8">
              {provider.tagline && (
                <p className="text-lg font-medium leading-relaxed text-charcoal/80">“{provider.tagline}”</p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(provider.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp {provider.name.split(' ')[0]}
                </a>
                <a
                  href={telLink(provider.phone)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-border bg-white py-3.5 text-sm font-bold text-charcoal transition hover:border-trust/40 hover:bg-cream/80"
                >
                  <svg className="h-5 w-5 text-charcoal/55" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call now
                </a>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">About</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">{provider.description}</p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-border bg-cream/60 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Experience</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-charcoal">{provider.yearsInBusiness}+ years</dd>
                  </div>
                  {provider.jobsCompleted && (
                    <div className="rounded-xl border border-border bg-cream/60 p-4">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Jobs logged</dt>
                      <dd className="mt-1 font-display text-lg font-bold text-charcoal">{provider.jobsCompleted.toLocaleString('en-ZA')}+</dd>
                    </div>
                  )}
                  <div className="rounded-xl border border-border bg-cream/60 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Member since</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-charcoal">{provider.joinedYear}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">Services offered</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {provider.services.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-white px-3 py-1.5 text-sm font-medium text-charcoal/75"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">Areas served</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                  {provider.areasServed.join(' · ')} — shout if your suburb borders these; many pros flex a few kms for
                  the right job.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">Photo gallery</h2>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  {provider.galleryColors.map((col, i) => (
                    <div
                      key={i}
                      className="aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-inner"
                      style={{
                        background: `linear-gradient(145deg, ${col}, ${provider.galleryColors[(i + 1) % provider.galleryColors.length]})`,
                      }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-charcoal/45">Illustrative panels — real listings carry job photos.</p>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">Reviews</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {provider.reviews.map((r) => (
                    <ReviewCard key={r.id} review={r} />
                  ))}
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-charcoal">Business hours</h2>
                  <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-white">
                    {provider.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4 px-4 py-3 text-sm">
                        <span className="font-medium text-charcoal">{h.day}</span>
                        <span className="text-charcoal/65">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-charcoal">Trust & verification</h2>
                  <ul className="mt-3 space-y-2 text-sm text-charcoal/70">
                    <li className="flex gap-2">
                      <span className="text-trust">✓</span> Business details checked at onboarding
                    </li>
                    <li className="flex gap-2">
                      <span className="text-trust">✓</span> Repeat complaint monitoring
                    </li>
                    <li className="flex gap-2">
                      <span className="text-trust">✓</span> Review authenticity signals
                    </li>
                    <li className="flex gap-2">
                      <span className="text-trust">✓</span> Report listing if something feels off
                    </li>
                  </ul>
                  <TrustBadge variant="response" label={provider.responseTime} className="mt-4" />
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
                <h2 className="font-display text-lg font-bold text-charcoal">Request a quote</h2>
                <p className="mt-2 text-sm text-charcoal/60">
                  Send a short brief — photos help. This demo doesn’t submit anywhere yet.
                </p>
                <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal/45">
                    Your name
                    <input
                      type="text"
                      placeholder="e.g. Thandi"
                      className="mt-1.5 w-full rounded-xl border border-border bg-cream/50 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal/45">
                    Suburb
                    <input
                      type="text"
                      placeholder="e.g. Umhlanga"
                      className="mt-1.5 w-full rounded-xl border border-border bg-cream/50 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal/45">
                    Job details
                    <textarea
                      rows={4}
                      placeholder="What’s broken, when are you home, any access issues?"
                      className="mt-1.5 w-full resize-none rounded-xl border border-border bg-cream/50 px-3 py-2.5 text-sm outline-none ring-trust/25 focus:ring-2"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-amber py-3 text-sm font-bold text-charcoal shadow-sm transition hover:bg-amber-dark hover:text-white"
                  >
                    Send quote request
                  </button>
                  <p className="text-center text-[11px] text-charcoal/45">Prefer speed? Use WhatsApp above.</p>
                </form>
              </div>

              <div className="rounded-2xl border border-trust/20 bg-mint/40 p-5">
                <p className="text-sm font-bold text-charcoal">Hiring checklist</p>
                <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-charcoal/70">
                  <li>Ask for an itemised quote in writing.</li>
                  <li>Confirm materials and warranty before work starts.</li>
                  <li>For electrical & gas, ask for the right certificates.</li>
                </ol>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </div>
  )
}

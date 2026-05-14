import { Link } from 'react-router-dom'
import { CategoryCard } from '../components/CategoryCard'
import { HeroMockup } from '../components/HeroMockup'
import { ProviderCard } from '../components/ProviderCard'
import { SearchBar } from '../components/SearchBar'
import { TrustBadge } from '../components/TrustBadge'
import { categories, featuredProviderSlugs, providers, seoLinks } from '../data/mockData'

const featured = providers.filter((p) => featuredProviderSlugs.includes(p.slug))

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-cream">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-trust/30 to-transparent" />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-charcoal/70 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-trust" />
              KZN · Gauteng · Western Cape
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem]">
              Find trusted local pros near you.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/70 sm:text-xl">
              Plumbers, electricians, handymen, carpenters, painters and repair specialists — verified, reviewed and
              ready on WhatsApp.
            </p>
            <div className="mt-8 max-w-xl">
              <SearchBar variant="hero" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-charcoal/55">
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No lead auctions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                WhatsApp-first contact
              </span>
            </div>
          </div>
          <HeroMockup />
        </div>
      </section>

      <section className="border-b border-border bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Popular categories
              </h2>
              <p className="mt-2 max-w-lg text-charcoal/65">Pick a trade — we’ll show pros who actually serve your area.</p>
            </div>
            <Link
              to="/search"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-trust hover:underline sm:self-auto"
            >
              View all
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-mint/35 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Built for real homes — and real WhatsApp chats
            </h2>
            <p className="mt-3 text-charcoal/70">
              We verify identity and business details, moderate reviews and prioritise pros who respond quickly. You
              stay in control: message first, call if you prefer, book when it feels right.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Verified listings',
                body: 'ID checks, business registration where applicable, and spot checks on repeat complaints.',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                ),
              },
              {
                title: 'Reviews you can trust',
                body: 'Job-tagged feedback from homeowners. We remove astroturfing and follow up on reports.',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                ),
              },
              {
                title: 'WhatsApp-first',
                body: 'Most locals want a quick voice note, photos of the job, and a time — we make that the default.',
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-float"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{item.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <TrustBadge variant="verified" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: '01', title: 'Search your suburb', body: 'Tell us what you need and where you are — no account required to browse.' },
              { step: '02', title: 'Compare pros', body: 'Ratings, response times, areas served and services — pick who feels right.' },
              { step: '03', title: 'Message on WhatsApp', body: 'Send photos, get a ballpark, book a slot. Pay the pro directly as agreed.' },
            ].map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-border bg-cream/60 p-6">
                <span className="font-display text-5xl font-extrabold text-charcoal/[0.07]">{s.step}</span>
                <h3 className="-mt-8 font-display text-xl font-bold text-charcoal">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">Featured pros</h2>
              <p className="mt-2 text-charcoal/65">High response rates, strong reviews, verified details.</p>
            </div>
            <Link
              to="/search"
              className="inline-flex items-center justify-center rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal/90"
            >
              Browse directory
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <ProviderCard key={p.id} provider={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Homeowners save time. Pros get fair leads.
              </h2>
              <ul className="mt-6 space-y-4 text-charcoal/75">
                <li className="flex gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-trust">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-charcoal">Clear profiles</strong> — services, areas, photos and hours in
                    one place.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-trust">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-charcoal">Emergency-friendly</strong> — filter pros who take urgent call-outs.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-trust">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-charcoal">No middleman on the job</strong> — you agree scope and price with
                    the business.
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-border bg-gradient-to-br from-mint/50 to-cream p-8 shadow-card">
              <p className="text-sm font-semibold uppercase tracking-wider text-charcoal/45">Typical homeowner flow</p>
              <p className="mt-3 font-display text-xl font-bold text-charcoal">“Burst pipe in Phoenix at 7pm.”</p>
              <div className="mt-6 space-y-3 rounded-2xl bg-white/90 p-4 text-sm text-charcoal/70 shadow-sm ring-1 ring-border">
                <p>1. Search “plumber” + “Phoenix”</p>
                <p>2. Filter verified + emergency</p>
                <p>3. WhatsApp photos → get quote → booked</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <TrustBadge variant="emergency" />
                <TrustBadge variant="response" label="Usually within 25 min" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">List your trade business on FixLocal</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Get discovered by homeowners in Durban, Ballito, Joburg, Cape Town and beyond. Start free, upgrade when
                you want more visibility and lead insights.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/for-providers"
                  className="inline-flex items-center justify-center rounded-xl bg-amber px-6 py-3.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-amber-dark hover:text-white"
                >
                  See plans & pricing
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Preview dashboard
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/45">What you get</p>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li>WhatsApp & call tracking</li>
                <li>Review invites after jobs</li>
                <li>Featured placement on higher tiers</li>
                <li>Profile completion checklist</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-charcoal sm:text-2xl">Find pros by suburb & category</h2>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/60">
            Handy entry points for search — more areas and trades ship with the full product.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {seoLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-charcoal/75 shadow-sm transition hover:border-trust/40 hover:text-trust"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

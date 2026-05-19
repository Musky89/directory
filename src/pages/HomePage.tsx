import { Link } from 'react-router-dom'
import { FixBriefSearch } from '../components/FixBriefSearch'
import { HomeHeroEditorial } from '../components/HomeHeroEditorial'
import { MarqueeStrip } from '../components/MarqueeStrip'
import { TestimonialWall } from '../components/TestimonialWall'
import { categories, heroHomeImageUrl, suburbs } from '../data/mockData'

const marqueeItems = [
  ...suburbs.slice(0, 28).map((s) => `${s.name}, ${s.region}`),
  ...categories.map((c) => c.shortLabel),
]

const needTiles = [
  {
    title: 'Plumbing',
    lines: ['Burst pipes', 'Leaks', 'Drains'],
    href: '/search?category=plumbers',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 3c-1.5 3-4 4.5-4 8a4 4 0 108 0c0-3.5-2.5-5-4-8zM9 17h6" />
    ),
    accent: 'from-sky-400/25 via-primary/10 to-emerald-400/15',
  },
  {
    title: 'Electrical',
    lines: ['Power trips', 'Faults', 'DB issues'],
    href: '/search?category=electricians',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 10V3L4 14h7v7l9-11h-7z" />,
    accent: 'from-amber-400/25 via-orange-400/10 to-amber-300/10',
  },
  {
    title: 'Geysers',
    lines: ['No hot water', 'Burst geyser', 'Element'],
    href: '/search?q=Geyser&category=plumbers',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7c0-2 1.5-3 4-3s4 1 4 3v3H8V7zm0 5h8v6a2 2 0 01-2 2h-4a2 2 0 01-2-2v-6z" />
    ),
    accent: 'from-cyan-400/20 via-primary/15 to-teal-300/15',
  },
  {
    title: 'Gate motors',
    lines: ['Stuck gate', 'Remotes', 'Repairs'],
    href: '/search?category=gate-motors',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h10M4 18h16" />,
    accent: 'from-slate-500/20 via-slate-400/10 to-primary/10',
  },
  {
    title: 'Appliance repairs',
    lines: ['Fridges', 'Ovens', 'Washers'],
    href: '/search?category=appliance-repair',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 3H5v4M9 21H5v-4M15 3h4v4M15 21h4v-4M12 8v8" />,
    accent: 'from-teal-400/20 via-emerald-400/10 to-cyan-300/10',
  },
  {
    title: 'Roof leaks',
    lines: ['Tiles', 'Valleys', 'Storm checks'],
    href: '/search?category=roof-repair',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l9-8 9 8M5 12v8h14v-8" />,
    accent: 'from-indigo-400/15 via-slate-400/10 to-sky-300/15',
  },
]

export function HomePage() {
  return (
    <>
      <HomeHeroEditorial imageUrl={heroHomeImageUrl} />
      <MarqueeStrip items={marqueeItems} />

      <section className="relative z-20 -mt-20 px-4 sm:-mt-24 sm:px-6 lg:-mt-28 lg:px-10">
        <FixBriefSearch />
      </section>

      {/* Categories */}
      <section className="relative border-b border-border bg-surface pb-20 pt-24 sm:pb-28 sm:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-page to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-subtle">Categories</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">What do you need help with?</h2>
              <p className="mt-3 max-w-xl text-lg text-muted">Choose a trade — we’ll surface pros who actually list your suburbs, with proof and reviews.</p>
            </div>
            <Link
              to="/search"
              className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface-2 px-5 py-2.5 text-sm font-bold text-ink shadow-sm transition hover:border-primary/30 hover:bg-surface lg:self-auto"
            >
              Browse all
              <svg className="h-4 w-4 text-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {needTiles.map((t) => (
              <Link
                key={t.title}
                to={t.href}
                className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-gradient-to-b from-surface to-surface-2/90 p-6 shadow-md ring-1 ring-black/[0.02] transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl"
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition duration-500 group-hover:opacity-100 ${t.accent}`}
                />
                <div className="relative flex items-start gap-4">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${t.accent} text-ink shadow-inner-soft ring-1 ring-white/60`}
                  >
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      {t.icon}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xl font-bold tracking-tight text-ink">{t.title}</p>
                    <ul className="mt-3 space-y-1.5 text-[15px] text-muted">
                      {t.lines.map((l) => (
                        <li key={l} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-primary/50" />
                          {l}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                      Browse pros
                      <svg className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TestimonialWall />

      {/* Trust + featured */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-navy via-navy-mid to-navy-deep text-white">
        <div className="fixlocal-dots-dark absolute inset-0 opacity-90" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
            {[
              {
                title: 'Verified properly',
                body: 'We check identity, location and qualifications so you’re not guessing who’s at your gate.',
              },
              {
                title: 'No quote spam',
                body: 'You choose who to contact. Your number isn’t blasted out to dozens of random businesses.',
              },
              {
                title: 'Built for WhatsApp',
                body: 'Start chats instantly with a clear brief — photos, suburb and urgency already in context.',
              },
            ].map((x) => (
              <div key={x.title} className="relative rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-6 shadow-lg backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-white/[0.06]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-bright/25 to-primary/10 text-primary-bright ring-1 ring-white/10">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{x.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{x.body}</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-14 sm:mt-16">
            <div className="rounded-[1.85rem] bg-gradient-to-br from-primary/35 via-white/30 to-amber/25 p-[1px] shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.8rem] border border-white/70 bg-surface p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-1 flex-col gap-6 sm:flex-row sm:items-center">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl shadow-lg ring-2 ring-white sm:h-28 sm:w-28">
                      <img
                        src="https://images.unsplash.com/photo-1585704032815-1a382a4148db?auto=format&fit=crop&w=240&q=85"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-subtle">Featured pro</p>
                      <p className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Kings Plumbing</p>
                      <p className="mt-1 text-[15px] text-muted">Verified plumber in Umhlanga</p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                          <svg className="h-4 w-4 text-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          4.8 <span className="font-semibold text-muted">(128 reviews)</span>
                        </span>
                        <span className="text-muted">Responds in <span className="font-bold text-ink">8 min</span></span>
                        <span className="font-bold text-ink">Call-out: R450 – R650</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:min-w-[220px]">
                    <a
                      href="https://wa.me/27820001122"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fl-btn-primary !rounded-2xl"
                    >
                      WhatsApp
                    </a>
                    <Link to="/p/kings-plumbing" className="fl-btn-secondary !rounded-2xl">
                      View profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="relative bg-page pb-24 pt-28 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-subtle">Ballpark costs</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Know what you might pay before you call.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { label: 'Plumber call-out', range: 'R450 – R850', hint: 'Typical first visit' },
              { label: 'Electrician call-out', range: 'R500 – R750', hint: 'Fault finding extra' },
              { label: 'Geyser repair', range: 'R850 – R1,200', hint: 'Parts dependent' },
            ].map((p) => (
              <div
                key={p.label}
                className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-surface p-6 shadow-md ring-1 ring-black/[0.02] transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg"
              >
                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
                <p className="text-sm font-semibold text-muted">{p.label}</p>
                <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink">{p.range}</p>
                <p className="mt-2 text-xs font-semibold text-subtle">{p.hint}</p>
              </div>
            ))}
          </div>
          <Link
            to="/search"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:gap-3"
          >
            View more prices
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-28 border-t border-border bg-surface pb-24 pt-20 sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-subtle">Simple flow</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">How it works</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { step: '01', t: 'Tell us what’s wrong', d: 'A few quick details — what, where and how urgent.' },
              { step: '02', t: 'Compare trusted pros', d: 'Reviews, response times, verification and call-out guidance.' },
              { step: '03', t: 'Message on WhatsApp', d: 'Send photos, agree scope, book a time. Pay the business directly.' },
            ].map((s) => (
              <div
                key={s.step}
                className="relative overflow-hidden rounded-[1.5rem] border border-border bg-gradient-to-b from-surface to-surface-2/80 p-8 shadow-md ring-1 ring-black/[0.02]"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">{s.step}</span>
                <h3 className="-mt-6 font-display text-xl font-bold tracking-tight text-ink">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/search" className="fl-btn-primary !rounded-full !px-8">
              Browse all pros
            </Link>
            <Link to="/how-it-works" className="fl-btn-secondary !rounded-full !px-8">
              Full guide
            </Link>
            <Link to="/quote" className="text-sm font-bold text-primary hover:underline">
              Get a quote →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

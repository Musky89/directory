import { Link } from 'react-router-dom'
import { FixBriefSearch } from '../components/FixBriefSearch'
import { heroHomeImageUrl } from '../data/mockData'

const needTiles = [
  {
    title: 'Plumbing',
    lines: ['Burst pipes', 'Leaks', 'Drains'],
    href: '/search?category=plumbers',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 3c-1.5 3-4 4.5-4 8a4 4 0 108 0c0-3.5-2.5-5-4-8zM9 17h6" />
    ),
  },
  {
    title: 'Electrical',
    lines: ['Power trips', 'Faults', 'DB issues'],
    href: '/search?category=electricians',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 10V3L4 14h7v7l9-11h-7z" />,
  },
  {
    title: 'Geysers',
    lines: ['No hot water', 'Burst geyser', 'Element'],
    href: '/search?q=Geyser&category=plumbers',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7c0-2 1.5-3 4-3s4 1 4 3v3H8V7zm0 5h8v6a2 2 0 01-2 2h-4a2 2 0 01-2-2v-6z" />
    ),
  },
  {
    title: 'Gate motors',
    lines: ['Stuck gate', 'Remotes', 'Repairs'],
    href: '/search?category=gate-motors',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h10M4 18h16" />,
  },
  {
    title: 'Appliance repairs',
    lines: ['Fridges', 'Ovens', 'Washers'],
    href: '/search?category=appliance-repair',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 3H5v4M9 21H5v-4M15 3h4v4M15 21h4v-4M12 8v8" />,
  },
  {
    title: 'Roof leaks',
    lines: ['Tiles', 'Valleys', 'Storm checks'],
    href: '/search?category=roof-repair',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l9-8 9 8M5 12v8h14v-8" />,
  },
]

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-ui bg-page pb-28 pt-10 sm:pb-32 sm:pt-14 lg:pb-36">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-[3.15rem]">
              Something broken at home?
            </h1>
            <p className="mt-4 text-2xl font-semibold text-primary sm:text-3xl">Find a trusted local pro near you.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/70">
              Verified plumbers, electricians, geyser specialists and repair pros — ready on WhatsApp when you need help.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[1.75rem] shadow-float ring-1 ring-black/5">
              <img src={heroHomeImageUrl} alt="" className="aspect-[4/3] h-full w-full object-cover sm:aspect-[5/4]" loading="eager" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 left-4 right-4 sm:left-6 sm:right-6 lg:-bottom-8">
              <div className="rounded-2xl border border-border-ui bg-white p-4 shadow-float">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-charcoal/45">Live brief</p>
                    <p className="mt-1 font-display text-lg font-bold text-charcoal">Geyser leaking · Umhlanga</p>
                    <span className="mt-2 inline-flex rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-primary-dark">
                      Available today
                    </span>
                  </div>
                  <a
                    href="https://wa.me/27820001122"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white shadow-md transition hover:brightness-105"
                    aria-label="WhatsApp"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
                <dl className="mt-4 grid gap-2 text-sm text-charcoal/70 sm:grid-cols-3">
                  <div className="rounded-xl bg-page px-3 py-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/45">Verified pros</dt>
                    <dd className="font-bold text-charcoal">4 nearby</dd>
                  </div>
                  <div className="rounded-xl bg-page px-3 py-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/45">Typical call-out</dt>
                    <dd className="font-bold text-charcoal">R450 – R850</dd>
                  </div>
                  <div className="rounded-xl bg-page px-3 py-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/45">Fastest response</dt>
                    <dd className="font-bold text-charcoal">8 min</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page to-transparent" />
      </section>

      <section className="relative z-10 -mt-16 px-4 sm:-mt-20 sm:px-6 lg:-mt-24 lg:px-8">
        <FixBriefSearch />
      </section>

      <section className="border-b border-border-ui bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">What do you need help with?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {needTiles.map((t) => (
              <Link
                key={t.title}
                to={t.href}
                className="group rounded-2xl border border-border-ui bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-page text-charcoal ring-1 ring-border-ui">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      {t.icon}
                    </svg>
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-charcoal">{t.title}</p>
                    <ul className="mt-2 space-y-1 text-sm text-charcoal/60">
                      {t.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm font-semibold text-primary">Browse pros →</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-b border-white/10 bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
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
              <div key={x.title} className="flex gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{x.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-20 mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.5rem] border border-border-ui bg-white p-5 shadow-float sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-charcoal/45">Featured pro</p>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
              <img
                src="https://images.unsplash.com/photo-1585704032815-1a382a4148db?auto=format&fit=crop&w=200&q=80"
                alt=""
                className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-1 ring-border-ui"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl font-bold text-charcoal">Kings Plumbing</p>
                <p className="text-sm text-charcoal/60">Verified plumber in Umhlanga</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-1 font-semibold text-charcoal">
                    <svg className="h-4 w-4 text-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    4.8 (128 reviews)
                  </span>
                  <span className="text-charcoal/55">Responds in 8 min</span>
                  <span className="font-semibold text-charcoal">Call-out: R450 – R650</span>
                </div>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-[220px]">
                <a
                  href="https://wa.me/27820001122"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-3 text-sm font-bold text-white shadow-sm hover:brightness-105"
                >
                  WhatsApp
                </a>
                <Link
                  to="/p/kings-plumbing"
                  className="inline-flex items-center justify-center rounded-xl border border-border-ui py-3 text-sm font-bold text-charcoal hover:border-primary/35"
                >
                  View profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-page pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Know what you might pay before you call.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { label: 'Plumber call-out', range: 'R450 – R850' },
              { label: 'Electrician call-out', range: 'R500 – R750' },
              { label: 'Geyser repair', range: 'R850 – R1,200' },
            ].map((p) => (
              <div key={p.label} className="rounded-2xl border border-border-ui bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-charcoal/55">{p.label}</p>
                <p className="mt-2 font-display text-2xl font-extrabold text-charcoal">{p.range}</p>
              </div>
            ))}
          </div>
          <Link to="/search" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
            View more prices →
          </Link>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-28 border-b border-border-ui bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-charcoal sm:text-3xl">How it works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: 'Tell us what’s wrong', d: 'A few quick details — what, where and how urgent.' },
              { t: 'Compare trusted pros', d: 'Reviews, response times, verification and call-out guidance.' },
              { t: 'Message on WhatsApp', d: 'Send photos, agree scope, book a time. Pay the business directly.' },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-border-ui bg-page p-6">
                <h3 className="font-display text-lg font-bold text-charcoal">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/search"
              className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary-dark"
            >
              Browse all pros
            </Link>
            <Link to="/for-providers" className="text-sm font-bold text-primary hover:underline">
              List your business →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

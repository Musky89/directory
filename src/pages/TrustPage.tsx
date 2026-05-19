import { Link } from 'react-router-dom'
import { Counter } from '../components/Counter'

const pillars = [
  {
    title: 'Verified before listed',
    body: 'No pay-to-skip. Identity, location and trade credentials are checked before a profile goes live.',
  },
  {
    title: 'Reviews you can trust',
    body: 'We flag suspicious patterns. Homeowners can only review after a WhatsApp enquiry is logged.',
  },
  {
    title: 'You stay in control',
    body: 'Your number isn’t blasted to dozens of businesses. You choose who to contact.',
  },
  {
    title: 'Disputes with an SLA',
    body: 'Report a listing or job issue — we respond within 48 hours with a documented process.',
  },
]

const process = [
  { title: 'Identity & business', body: 'Smart ID + CIPC registration where applicable.' },
  { title: 'Address & references', body: 'Physical address verified. Featured pros get a workshop visit + 2 reference calls.' },
  { title: 'Trade credentials', body: 'PIRB, Wireman’s Licence, SAQCC and other trade-specific certs checked.' },
  { title: 'Ongoing monitoring', body: 'Review integrity, response patterns and homeowner reports.' },
]

export function TrustPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="fixlocal-mesh absolute inset-0" />
        <div className="fixlocal-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="fl-section-kicker">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Trust & safety
              </span>
              <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                <span className="text-gradient-brand">Trust</span> isn’t a tagline.
                <br />
                It’s how we built this.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Every provider on FixLocal is vetted before they can take a single lead. Here’s exactly what verification means for you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/search" className="fl-btn-primary !rounded-full !px-8">
                  Browse verified pros
                </Link>
                <a href="#process" className="fl-btn-secondary !rounded-full !px-8">
                  See the process
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
                <div>
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-ink">
                    <Counter to={2480} suffix="+" />
                  </dd>
                  <dt className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Verified pros</dt>
                </div>
                <div>
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-ink">
                    <Counter to={4} suffix="-stage" />
                  </dd>
                  <dt className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Verification</dt>
                </div>
                <div>
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-ink">
                    <Counter to={48} suffix="h" />
                  </dd>
                  <dt className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Dispute SLA</dt>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-5">
              <TrustSeal />
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-28 border-b border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-subtle">Verification process</p>
          <h2 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Four stages before anyone sees your number
          </h2>
          <ol className="mt-14 grid gap-5 md:grid-cols-2">
            {process.map((p, i) => (
              <li
                key={p.title}
                className="flex gap-5 rounded-[1.5rem] border border-border bg-gradient-to-b from-surface to-surface-2/80 p-6 shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint font-display text-lg font-extrabold text-primary-dark">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border bg-page py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Our trust pillars</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {pillars.map((p) => (
              <article key={p.title} className="fl-card-elevated p-6">
                <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-mid to-navy-deep py-20 text-white sm:py-28">
        <div className="fixlocal-dots-dark absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight">Questions about a listing?</h2>
          <p className="mt-4 text-white/65">Report suspicious activity or a dispute — we document every case and respond within 48 hours.</p>
          <p className="mt-6 font-semibold text-white/90">hello@fixlocal.co.za</p>
          <Link to="/search" className="mt-8 inline-flex fl-btn-primary !rounded-full !px-8">
            Find verified help
          </Link>
        </div>
      </section>
    </>
  )
}

function TrustSeal() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/25 to-amber/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.85rem] border border-border bg-surface p-8 shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-bright to-primary-dark text-white shadow-glow-primary">
          <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <p className="mt-6 text-center font-display text-xl font-bold text-ink">FixLocal Verified</p>
        <p className="mt-2 text-center text-sm text-muted">Identity · location · trade · reviews</p>
        <ul className="mt-6 space-y-2 text-sm font-medium text-ink/85">
          {['No pay-to-skip verification', 'Featured = site visit + refs', '48h dispute response SLA'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

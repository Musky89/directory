import { Link } from 'react-router-dom'

const journey = [
  {
    step: '01',
    eyebrow: 'The search',
    title: 'Tell us what’s broken and where.',
    body: 'Type the service and your suburb. We match verified pros within your corridor — no account required.',
    bullets: ['Suburb-level precision', 'Map + list view', 'Live availability indicators'],
  },
  {
    step: '02',
    eyebrow: 'The shortlist',
    title: 'Filter to who actually fits the job.',
    body: 'Verified-only, emergency-available, 4.5+ rating, fast response. Filters built around what matters on a call-out.',
    bullets: ['Verified & emergency filters', 'Sort by rating or response', 'Save a personal shortlist'],
  },
  {
    step: '03',
    eyebrow: 'The profile',
    title: 'See real proof, not marketing fluff.',
    body: 'Trade certifications, real reviews, response time, recent jobs and areas served. No stock photos.',
    bullets: ['ID, address & trade cert checks', 'Gallery of completed jobs', 'Reviews tied to real enquiries'],
  },
  {
    step: '04',
    eyebrow: 'WhatsApp',
    title: 'Message with context already filled in.',
    body: 'One tap opens WhatsApp with your brief — suburb, urgency and job type pre-loaded. You still hit send.',
    bullets: ['Pre-filled brief message', 'Share photos in-thread', 'Agree scope & book directly'],
  },
]

export function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="fixlocal-mesh absolute inset-0" />
        <div className="fixlocal-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 text-center sm:px-6 sm:pb-24 sm:pt-32 lg:px-10">
          <span className="fl-section-kicker mx-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            How FixLocal works
          </span>
          <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            From <span className="text-gradient-brand">“uh oh”</span> to “they’re on their way.”
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Six little steps, one trusted pro at the end. Here’s exactly what happens when you use FixLocal to find help at home.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/search" className="fl-btn-primary !rounded-full !px-8">
              Try it now
            </Link>
            <Link to="/quote" className="fl-btn-secondary !rounded-full !px-8">
              Get a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-subtle">The journey</p>
          <h2 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What happens after you search
          </h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {journey.map((j) => (
              <article
                key={j.step}
                className="relative overflow-hidden rounded-[1.5rem] border border-border bg-gradient-to-b from-surface to-surface-2/80 p-8 shadow-md ring-1 ring-black/[0.02]"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">{j.step}</span>
                <p className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-subtle">{j.eyebrow}</p>
                <h3 className="-mt-4 font-display text-xl font-bold tracking-tight text-ink">{j.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{j.body}</p>
                <ul className="mt-5 space-y-2">
                  {j.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm font-medium text-ink/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-navy via-navy-mid to-navy-deep py-20 text-white sm:py-28">
        <div className="fixlocal-dots-dark absolute inset-0 opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/45">Behind the scenes</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                We verify before they get your number.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/65">
                Every provider passes identity, location and trade checks. Featured pros get an extra site visit and reference calls.
                <Link to="/trust" className="ml-1 font-bold text-primary-bright hover:underline">
                  See our trust process →
                </Link>
              </p>
            </div>
            <div className="fl-glass-dark rounded-[1.75rem] p-8">
              <ol className="space-y-6">
                {[
                  ['ID & business registration', 'Smart ID + CIPC where applicable'],
                  ['Service area proof', 'Suburbs they actually cover'],
                  ['Trade credentials', 'PIRB, Wireman’s, SAQCC as relevant'],
                  ['Ongoing monitoring', 'Review patterns & dispute SLA'],
                ].map(([title, sub], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-sm font-extrabold text-primary-bright">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-white">{title}</p>
                      <p className="mt-0.5 text-sm text-white/55">{sub}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-page py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Ready to find someone you trust?</h2>
          <p className="mt-4 text-muted">Browse verified pros in your suburb — or send a brief and we’ll shortlist three matches.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/search" className="fl-btn-primary !rounded-full !px-8">
              Browse pros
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

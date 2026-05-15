import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { DashboardMetric } from '../components/DashboardMetric'

const navItems = [
  { label: 'Dashboard', active: true, href: '/dashboard' },
  { label: 'Profile', active: false, href: '/p/kings-plumbing' },
  { label: 'Leads & messages', active: false, href: '/search' },
  { label: 'Reviews', active: false, href: '/p/kings-plumbing' },
  { label: 'Profile performance', active: false, href: '/dashboard' },
  { label: 'Photos', active: false, href: '/dashboard' },
  { label: 'Services', active: false, href: '/dashboard' },
  { label: 'Settings', active: false, href: '/dashboard' },
  { label: 'Billing', active: false, href: '/for-providers#pricing' },
]

function NavIcon({ children }: { children: ReactNode }) {
  return (
    <span className="text-white/55 group-[.active]:text-white">{children}</span>
  )
}

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-page pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
        <aside className="w-full shrink-0 overflow-hidden rounded-2xl bg-navy text-white shadow-sm lg:w-64">
          <div className="flex items-center gap-2 px-5 py-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2l7 4v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V6l7-4z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-display text-lg font-extrabold">FixLocal</span>
          </div>
          <nav className="space-y-1 px-2 pb-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={[
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                  item.active ? 'active bg-white/10 text-white' : 'text-white/65 hover:bg-white/5 hover:text-white',
                ].join(' ')}
              >
                <NavIcon>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                </NavIcon>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-white/10 px-4 py-5">
            <p className="text-xs font-semibold text-white/45">Need help?</p>
            <button
              type="button"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 py-2.5 text-sm font-bold text-white hover:brightness-105"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat with us
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Good morning, Kings Plumbing 👋</h1>
              <p className="mt-1 text-sm text-charcoal/60">Here’s how your business is performing.</p>
            </div>
            <label className="self-start">
              <span className="sr-only">Date range</span>
              <select className="rounded-full border border-border-ui bg-white px-4 py-2 text-sm font-semibold text-charcoal outline-none ring-primary/25 focus:ring-2">
                <option>May 1 – May 31</option>
                <option>Apr 1 – Apr 30</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <DashboardMetric label="Profile views" value="356" hint="Last 30 days" trend="up" trendLabel="↑ 24% vs Apr" />
            <DashboardMetric label="WhatsApp clicks" value="89" hint="Primary channel" trend="up" trendLabel="↑ 31% vs Apr" />
            <DashboardMetric label="Enquiries" value="23" hint="Meaningful conversations" trend="up" trendLabel="↑ 13% vs Apr" />
            <DashboardMetric label="New reviews" value="7" hint="Last 30 days" trend="up" trendLabel="↑ 2 vs Apr" />
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="rounded-2xl border border-border-ui bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-charcoal">Profile performance</h2>
                <select className="rounded-full border border-border-ui bg-page px-3 py-1.5 text-xs font-bold text-charcoal/70 outline-none">
                  <option>Views</option>
                </select>
              </div>
              <div className="mt-4 h-56 rounded-xl bg-gradient-to-b from-primary/10 via-page to-white">
                <svg viewBox="0 0 520 200" className="h-full w-full" role="img" aria-label="Views trend chart (illustrative)">
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16a34a" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 150 C40 120, 80 170, 120 130 C160 90, 200 140, 240 110 C280 80, 320 120, 360 95 C400 70, 440 105, 520 85 L520 200 L0 200 Z"
                    fill="url(#g)"
                  />
                  <path
                    d="M0 150 C40 120, 80 170, 120 130 C160 90, 200 140, 240 110 C280 80, 320 120, 360 95 C400 70, 440 105, 520 85"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="rounded-2xl border border-border-ui bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-charcoal">Profile completeness</h2>
              <p className="mt-2 font-display text-4xl font-extrabold text-navy">85%</p>
              <ul className="mt-3 space-y-2 text-sm text-charcoal/70">
                {[
                  ['Business details', true],
                  ['Services', true],
                  ['Work photos', '5/10'],
                  ['Business hours', true],
                  ['Area served', true],
                  ['Verification', true],
                ].map((row) => (
                  <li key={String(row[0])} className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-charcoal/75">{row[0]}</span>
                    <span className={row[1] === true ? 'text-primary' : 'text-charcoal/45'}>{row[1] === true ? '✓' : row[1]}</span>
                  </li>
                ))}
              </ul>
              <button type="button" className="mt-5 w-full rounded-xl bg-primary py-3 text-sm font-extrabold text-white hover:bg-primary-dark">
                Improve profile
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="rounded-2xl border border-border-ui bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-charcoal">Recent activity</h2>
              <ul className="mt-4 divide-y divide-border-ui">
                {[
                  ['New WhatsApp click', 'Burst pipe in La Lucia', '2m ago'],
                  ['New review received', '5 stars from Tshepo M.', '1h ago'],
                  ['Profile viewed', 'Durban North', '2h ago'],
                ].map(([t, s, time]) => (
                  <li key={t} className="py-4">
                    <p className="text-sm font-bold text-charcoal">{t}</p>
                    <p className="mt-0.5 text-sm text-charcoal/65">{s}</p>
                    <p className="mt-1 text-xs font-semibold text-charcoal/40">{time}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber/30 bg-amber/15 p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-charcoal">Upgrade to Featured</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">Get more visibility and enquiries from customers in your area.</p>
              <Link
                to="/for-providers#pricing"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-navy px-4 py-3 text-sm font-extrabold text-white hover:bg-navy-deep"
              >
                View plans
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/p/kings-plumbing"
              className="rounded-full border border-border-ui bg-white px-4 py-2 text-sm font-bold text-charcoal hover:border-primary/35"
            >
              View public profile
            </Link>
            <Link to="/search" className="rounded-full border border-border-ui bg-white px-4 py-2 text-sm font-bold text-charcoal/70 hover:border-primary/35">
              Preview search appearance
            </Link>
          </div>
        </main>
      </div>
    </div>
  )
}

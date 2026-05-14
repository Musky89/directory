import { Link } from 'react-router-dom'
import { DashboardMetric } from '../components/DashboardMetric'

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-cream pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/45">Provider dashboard</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">Durban North Plumbing Co.</h1>
            <p className="mt-1 text-sm text-charcoal/60">Prototype preview — numbers are illustrative.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/p/durban-north-plumbing-co"
              className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-charcoal transition hover:border-trust/40"
            >
              View public profile
            </Link>
            <Link
              to="/for-providers"
              className="rounded-full bg-trust px-4 py-2 text-sm font-semibold text-white transition hover:bg-trust-dark"
            >
              Upgrade plan
            </Link>
          </div>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-amber/35 bg-gradient-to-r from-amber/15 to-mint/40 p-6 shadow-sm sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-charcoal">You’re on Starter — unlock Pro insights</p>
            <p className="mt-1 text-sm text-charcoal/65">See WhatsApp vs call split, peak enquiry times, and competitor benchmarks in your suburbs.</p>
          </div>
          <Link
            to="/for-providers#pricing"
            className="mt-4 inline-flex shrink-0 items-center justify-center rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal/90 sm:mt-0"
          >
            View Pro
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardMetric label="Profile completion" value="82%" hint="Add 3 more photos to hit 100%." trend="up" trendLabel="+6% this week" />
          <DashboardMetric label="Profile views" value="1,284" hint="Last 30 days" trend="up" trendLabel="+18% vs prior" />
          <DashboardMetric label="WhatsApp clicks" value="312" hint="Primary contact method" trend="up" trendLabel="+9% vs prior" />
          <DashboardMetric label="Call clicks" value="74" hint="Tracked taps to dial" trend="neutral" trendLabel="Stable" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-charcoal">Recent leads</h2>
              <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-trust">Last 7 days</span>
            </div>
            <ul className="mt-4 divide-y divide-border">
              {[
                { t: 'WhatsApp · Geyser replacement', s: 'Umhlanga · 2h ago', v: 'Hot' },
                { t: 'Call · Blocked kitchen drain', s: 'Durban North · Yesterday', v: 'Warm' },
                { t: 'WhatsApp · Bathroom renovation', s: 'La Lucia · 3d ago', v: 'New' },
              ].map((row) => (
                <li key={row.t} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{row.t}</p>
                    <p className="mt-0.5 text-xs text-charcoal/50">{row.s}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-charcoal/55">
                    {row.v}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-charcoal">Reviews</h2>
              <DashboardMetric className="mt-4 border-0 p-0 shadow-none" label="Average rating" value="4.9" hint="Across 186 reviews" />
              <p className="mt-3 text-sm text-charcoal/60">Send review invites after completed jobs — it lifts your rank in search.</p>
              <button type="button" className="mt-4 w-full rounded-xl border border-border py-2.5 text-sm font-semibold text-charcoal transition hover:border-trust/40">
                Send invites
              </button>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-charcoal">Edit profile</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {['Business details', 'Services & pricing notes', 'Service areas', 'Photos & gallery', 'Hours & emergencies'].map(
                  (item) => (
                    <li key={item}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-left font-medium text-charcoal/75 transition hover:border-border hover:bg-cream/60"
                      >
                        {item}
                        <span className="text-charcoal/35">→</span>
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

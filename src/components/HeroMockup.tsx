import { Link } from 'react-router-dom'
import { providers } from '../data/mockData'

export function HeroMockup() {
  const p1 = providers[0]
  const p2 = providers[5]

  return (
    <div className="relative mx-auto w-full max-w-lg select-none lg:max-w-none">
      <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-mint/80 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-10 -right-4 h-44 w-44 rounded-full bg-amber/20 blur-3xl" aria-hidden="true" />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-float">
        <div className="flex items-center justify-between border-b border-border bg-cream/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-trust/80" />
          </div>
          <p className="text-xs font-medium text-charcoal/45">fixlocal.co.za/search</p>
          <span className="w-10" />
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[220px] bg-gradient-to-br from-mint/40 via-cream to-cream p-4 sm:p-5">
            <div className="absolute inset-0 opacity-[0.35]" aria-hidden="true">
              <svg className="h-full w-full" viewBox="0 0 400 280" fill="none">
                <path
                  d="M40 200c40-30 80-20 120 5s100 40 160 20"
                  stroke="#127C56"
                  strokeOpacity="0.25"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M60 120c50 10 90-20 140-15s90 25 140 10"
                  stroke="#111827"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="120" cy="100" r="6" fill="#127C56" fillOpacity="0.35" />
                <circle cx="220" cy="140" r="8" fill="#F6A623" fillOpacity="0.45" />
                <circle cx="300" cy="90" r="5" fill="#127C56" fillOpacity="0.3" />
              </svg>
            </div>

            <div className="relative rounded-xl border border-border/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/45">Near you</p>
              <p className="mt-1 font-display text-sm font-bold text-charcoal">Durban North · Umhlanga</p>
              <div className="mt-3 space-y-2">
                <MiniRow title={p1.name} subtitle="Plumbing · 4.9" accent={p1.galleryColors[0]} />
                <MiniRow title={p2.name} subtitle="Gate motors · 4.9" accent={p2.galleryColors[1]} />
              </div>
            </div>

            <div className="relative mt-3 flex gap-2">
              <span className="rounded-lg bg-white/90 px-2 py-1 text-[10px] font-semibold text-charcoal/60 shadow-sm">
                Verified only
              </span>
              <span className="rounded-lg bg-white/90 px-2 py-1 text-[10px] font-semibold text-charcoal/60 shadow-sm">
                Sort: Recommended
              </span>
            </div>
          </div>

          <div className="border-t border-border bg-white p-4 sm:border-l sm:border-t-0 lg:min-h-[280px]">
            <p className="text-xs font-semibold text-charcoal/50">Map view</p>
            <div className="mt-2 flex h-[calc(100%-1.5rem)] min-h-[160px] items-center justify-center rounded-xl bg-gradient-to-b from-charcoal/[0.03] to-mint/30">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-border">
                  <svg className="h-6 w-6 text-trust" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 01.553-.894L9 2l6 3 6-3v12l-6 3-6-3z" />
                  </svg>
                </div>
                <p className="mt-2 text-xs font-medium text-charcoal/55">Live map in the real app</p>
                <Link to="/search" className="mt-2 inline-block text-xs font-semibold text-trust hover:underline">
                  Open search
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniRow({ title, subtitle, accent }: { title: string; subtitle: string; accent: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-cream/40 px-2.5 py-2">
      <span className="h-9 w-9 shrink-0 rounded-lg shadow-inner" style={{ backgroundColor: accent }} />
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-charcoal">{title}</p>
        <p className="text-[10px] text-charcoal/50">{subtitle}</p>
      </div>
      <span className="ml-auto shrink-0 rounded-full bg-[#25D366] px-2 py-0.5 text-[9px] font-bold text-white">
        WA
      </span>
    </div>
  )
}

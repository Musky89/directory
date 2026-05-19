import { Link } from 'react-router-dom'
import { seoLinks } from '../data/mockData'

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-to-b from-surface to-surface-2/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight text-ink">FixLocal</p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
              Find trusted local pros near you — verified where it matters, reviewed by neighbours, and one tap away on WhatsApp.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Explore</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/search" className="font-semibold text-ink/85 transition hover:text-primary">
                  Find help
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="font-semibold text-ink/85 transition hover:text-primary">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="/quote" className="font-semibold text-ink/85 transition hover:text-primary">
                  Get a quote
                </Link>
              </li>
              <li>
                <Link to="/for-providers" className="font-semibold text-ink/85 transition hover:text-primary">
                  For providers
                </Link>
              </li>
              <li>
                <Link to="/onboarding" className="font-semibold text-ink/85 transition hover:text-primary">
                  List your business
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="font-semibold text-ink/85 transition hover:text-primary">
                  Provider dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Trust</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/trust" className="font-semibold text-ink/85 transition hover:text-primary">
                  Trust & safety
                </Link>
              </li>
              <li className="text-muted">Report a listing</li>
              <li className="text-muted">Help centre</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Contact</p>
            <p className="mt-4 text-sm font-semibold text-ink/90">hello@fixlocal.co.za</p>
            <p className="mt-1 text-sm text-muted">Mon–Fri, 08:00–17:00 (SAST)</p>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Popular searches</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {seoLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-bold text-muted shadow-xs transition hover:border-primary/30 hover:bg-surface-2 hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-xs font-medium text-subtle">
          © {new Date().getFullYear()} FixLocal. Demo prototype — data is illustrative.
        </p>
      </div>
    </footer>
  )
}

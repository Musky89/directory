import { Link } from 'react-router-dom'
import { seoLinks } from '../data/mockData'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-charcoal">
              Fix<span className="text-trust">Local</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/70">
              Find trusted local pros near you. Built for South African homeowners — WhatsApp-first, reviews-backed,
              no nonsense.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/search" className="text-charcoal/80 hover:text-trust">
                  Browse all categories
                </Link>
              </li>
              <li>
                <Link to="/for-providers" className="text-charcoal/80 hover:text-trust">
                  List your business
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-charcoal/80 hover:text-trust">
                  Provider dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Trust</p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/80">
              <li>ID & business verification</li>
              <li>Review moderation</li>
              <li>Report a listing</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Contact</p>
            <p className="mt-3 text-sm text-charcoal/80">hello@fixlocal.co.za</p>
            <p className="mt-1 text-sm text-charcoal/80">Mon–Fri, 08:00–17:00 (SAST)</p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Popular searches</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {seoLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-full border border-border bg-cream px-3 py-1.5 text-xs font-medium text-charcoal/80 transition hover:border-trust/40 hover:bg-mint/50"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-charcoal/45">
          © {new Date().getFullYear()} FixLocal. Demo prototype — data is illustrative.
        </p>
      </div>
    </footer>
  )
}

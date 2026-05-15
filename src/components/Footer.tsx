import { Link } from 'react-router-dom'
import { seoLinks } from '../data/mockData'

export function Footer() {
  return (
    <footer className="border-t border-border-ui bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-extrabold text-charcoal">FixLocal</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/70">
              Find trusted local pros near you — verified where it matters, reviewed by neighbours, and one tap away on WhatsApp.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/45">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/search" className="font-semibold text-charcoal/80 hover:text-primary">
                  Find help
                </Link>
              </li>
              <li>
                <Link to="/for-providers" className="font-semibold text-charcoal/80 hover:text-primary">
                  For providers
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="font-semibold text-charcoal/80 hover:text-primary">
                  Provider dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/45">Trust</p>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/75">
              <li>Verification & reviews</li>
              <li>Report a listing</li>
              <li>Help centre</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/45">Contact</p>
            <p className="mt-3 text-sm text-charcoal/75">hello@fixlocal.co.za</p>
            <p className="mt-1 text-sm text-charcoal/75">Mon–Fri, 08:00–17:00 (SAST)</p>
          </div>
        </div>

        <div className="mt-12 border-t border-border-ui pt-8">
          <p className="text-xs font-bold uppercase tracking-wider text-charcoal/45">Popular searches</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {seoLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-full border border-border-ui bg-page px-3 py-1.5 text-xs font-semibold text-charcoal/75 transition hover:border-primary/35 hover:bg-white"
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

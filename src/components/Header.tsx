import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'text-sm font-medium transition-colors duration-200',
    isActive ? 'text-trust' : 'text-charcoal/70 hover:text-charcoal',
  ].join(' ')

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2" aria-label="FixLocal home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-trust text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3L4 9v12h6v-7h4v7h6V9l-8-6z"
                fill="currentColor"
                className="opacity-95"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-charcoal sm:text-xl">
            Fix<span className="text-trust">Local</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <NavLink to="/search" className={navLinkClass}>
            Find a Pro
          </NavLink>
          <NavLink to="/for-providers" className={navLinkClass}>
            List your Business
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/search"
            className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-charcoal shadow-sm transition hover:border-trust/40 hover:shadow-md"
          >
            Search
          </Link>
          <Link
            to="/for-providers"
            className="rounded-full bg-trust px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-trust-dark"
          >
            Get listed
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-charcoal md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          {open ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-cream px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <Link
              to="/search"
              className="rounded-xl px-3 py-3 text-base font-medium text-charcoal hover:bg-mint/60"
              onClick={() => setOpen(false)}
            >
              Find a Pro
            </Link>
            <Link
              to="/for-providers"
              className="rounded-xl px-3 py-3 text-base font-medium text-charcoal hover:bg-mint/60"
              onClick={() => setOpen(false)}
            >
              List your Business
            </Link>
            <Link
              to="/dashboard"
              className="rounded-xl px-3 py-3 text-base font-medium text-charcoal hover:bg-mint/60"
              onClick={() => setOpen(false)}
            >
              Dashboard preview
            </Link>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                to="/search"
                className="rounded-full bg-trust py-3 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Search pros
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

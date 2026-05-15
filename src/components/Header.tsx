import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    'text-sm font-semibold transition-colors',
    isActive ? 'text-primary' : 'text-charcoal/70 hover:text-charcoal',
  ].join(' ')

export function Header() {
  const [open, setOpen] = useState(false)
  const [region, setRegion] = useState('Durban, KZN')

  return (
    <header className="sticky top-0 z-50 border-b border-border-ui bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2" aria-label="FixLocal home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm ring-1 ring-primary/20 transition group-hover:scale-[1.02]">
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
          <span className="font-display text-lg font-extrabold tracking-tight text-charcoal sm:text-xl">FixLocal</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <NavLink to="/search" className={navClass}>
            Find help
          </NavLink>
          <a href="/#how-it-works" className="text-sm font-semibold text-charcoal/70 hover:text-charcoal">
            How it works
          </a>
          <NavLink to="/for-providers" className={navClass}>
            For providers
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <label className="relative">
            <span className="sr-only">Your area</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
              </svg>
            </span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="appearance-none rounded-full border border-border-ui bg-page py-2 pl-9 pr-8 text-sm font-semibold text-charcoal outline-none ring-primary/25 focus:ring-2"
            >
              <option>Durban, KZN</option>
              <option>Cape Town, WC</option>
              <option>Johannesburg, GP</option>
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal/35">▾</span>
          </label>

          <Link
            to="/for-providers"
            className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
          >
            List your business
          </Link>

          <Link
            to="/dashboard"
            className="hidden h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border-ui bg-page text-xs font-bold text-charcoal/70 xl:flex"
            title="Dashboard preview"
          >
            KP
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-ui bg-white text-charcoal lg:hidden"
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
        <div id="mobile-nav" className="border-t border-border-ui bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link to="/search" className="rounded-xl px-3 py-3 text-base font-semibold text-charcoal hover:bg-page" onClick={() => setOpen(false)}>
              Find help
            </Link>
            <a href="/#how-it-works" className="rounded-xl px-3 py-3 text-base font-semibold text-charcoal hover:bg-page" onClick={() => setOpen(false)}>
              How it works
            </a>
            <Link to="/for-providers" className="rounded-xl px-3 py-3 text-base font-semibold text-charcoal hover:bg-page" onClick={() => setOpen(false)}>
              For providers
            </Link>
            <Link to="/dashboard" className="rounded-xl px-3 py-3 text-base font-semibold text-charcoal hover:bg-page" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
            <Link
              to="/for-providers"
              className="mt-3 rounded-full bg-primary py-3 text-center text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              List your business
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    'relative py-1 text-[13px] font-semibold tracking-tight transition-colors duration-200',
    isActive
      ? 'text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-primary after:to-primary-bright'
      : 'text-muted hover:text-ink',
  ].join(' ')

export function Header() {
  const [open, setOpen] = useState(false)
  const [region, setRegion] = useState('Durban, KZN')

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/80 shadow-xs backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-10">
        <Link to="/" className="group flex items-center gap-3" aria-label="FixLocal home">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary-bright via-primary to-primary-dark text-white shadow-md ring-1 ring-white/25 transition duration-300 group-hover:scale-[1.03] group-hover:shadow-glow-primary">
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/25 to-transparent opacity-60" />
            <svg className="relative h-5 w-5 drop-shadow-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2l7 4v6c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V6l7-4z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-[1.35rem]">FixLocal</span>
            <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle sm:block">
              Local pros · real reviews
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
          <NavLink to="/search" className={navClass}>
            Find help
          </NavLink>
          <NavLink to="/how-it-works" className={navClass}>
            How it works
          </NavLink>
          <NavLink to="/trust" className={navClass}>
            Trust
          </NavLink>
          <NavLink to="/for-providers" className={navClass}>
            For providers
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <label className="group/region relative">
            <span className="sr-only">Your area</span>
            <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-subtle transition group-hover/region:text-muted">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
              </svg>
            </span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="appearance-none cursor-pointer rounded-full border border-border bg-surface-2/90 py-2.5 pl-10 pr-9 text-[13px] font-semibold text-ink shadow-inner-soft outline-none ring-0 transition hover:border-border-strong hover:bg-surface focus:border-primary/35 focus:shadow-md"
            >
              <option>Durban, KZN</option>
              <option>Cape Town, WC</option>
              <option>Johannesburg, GP</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-subtle">▾</span>
          </label>

          <Link to="/for-providers" className="fl-btn-primary !rounded-full !px-5 !py-2.5 !text-[13px]">
            List your business
          </Link>

          <Link
            to="/dashboard"
            className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-border bg-gradient-to-b from-surface to-surface-2 text-[11px] font-bold text-muted shadow-sm transition hover:border-primary/30 hover:text-ink xl:flex"
            title="Dashboard"
          >
            KP
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-surface text-charcoal shadow-sm transition hover:border-border-strong hover:shadow-md lg:hidden"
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
        <div id="mobile-nav" className="border-t border-border bg-surface/95 px-4 py-5 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link to="/search" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              Find help
            </Link>
            <Link to="/how-it-works" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              How it works
            </Link>
            <Link to="/trust" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              Trust
            </Link>
            <Link to="/quote" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              Get a quote
            </Link>
            <Link to="/for-providers" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              For providers
            </Link>
            <Link to="/dashboard" className="rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-surface-2" onClick={() => setOpen(false)}>
              Dashboard
            </Link>
            <Link to="/for-providers" className="mt-3 fl-btn-primary justify-center py-3.5" onClick={() => setOpen(false)}>
              List your business
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

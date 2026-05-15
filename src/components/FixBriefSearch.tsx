import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Urgency } from '../data/mockData'

export function FixBriefSearch() {
  const navigate = useNavigate()
  const [what, setWhat] = useState('')
  const [where, setWhere] = useState('')
  const [urgency, setUrgency] = useState<Urgency>('today')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (what.trim()) params.set('q', what.trim())
    if (where.trim()) params.set('location', where.trim())
    params.set('urgency', urgency)
    navigate(`/search?${params.toString()}`)
  }

  const seg = (uKey: Urgency, label: string, icon: ReactNode, active: boolean, activeClass: string) => (
    <button
      type="button"
      key={uKey}
      onClick={() => setUrgency(uKey)}
      className={[
        'relative flex flex-1 items-center justify-center gap-2 rounded-[1.1rem] px-3 py-3 text-[13px] font-bold tracking-tight transition duration-300',
        active
          ? `${activeClass} shadow-md ring-1 ring-black/[0.04]`
          : 'text-muted hover:bg-surface/80 hover:text-ink',
      ].join(' ')}
    >
      {icon}
      {label}
    </button>
  )

  return (
    <div className="relative mx-auto max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.1rem] bg-gradient-to-br from-primary/20 via-white/0 to-amber/15 opacity-90 blur-xl sm:-inset-5"
      />
      <div className="relative rounded-[1.85rem] bg-gradient-to-br from-primary/25 via-border/60 to-amber/20 p-[1px] shadow-xl">
        <form
          onSubmit={onSubmit}
          className="relative overflow-hidden rounded-[1.8rem] border border-white/60 bg-surface/95 p-6 shadow-inner-soft backdrop-blur-2xl sm:p-8"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-amber/10 blur-3xl" />

          <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="fl-section-kicker !tracking-[0.18em]">Start a fix brief</p>
              <p className="mt-3 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">Tell us what’s going wrong</p>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">We’ll match you with pros who actually work your area — fast, verified, WhatsApp-ready.</p>
            </div>
          </div>

          <div className="relative mt-8 grid gap-5 lg:grid-cols-2">
            <label className="block">
              <span className="text-[12px] font-bold uppercase tracking-wider text-subtle">What needs fixing?</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-subtle">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  value={what}
                  onChange={(e) => setWhat(e.target.value)}
                  placeholder="Burst pipe, no hot water…"
                  className="fl-input !bg-surface/90"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-[12px] font-bold uppercase tracking-wider text-subtle">Where are you?</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-subtle">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
                  </svg>
                </span>
                <input
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  placeholder="Umhlanga, Durban North…"
                  className="fl-input !bg-surface/90"
                />
              </div>
            </label>
          </div>

          <div className="relative mt-6">
            <span className="text-[12px] font-bold uppercase tracking-wider text-subtle">How urgent is it?</span>
            <div className="mt-2.5 flex gap-1.5 rounded-[1.25rem] border border-border bg-surface-2/90 p-1.5 shadow-inner-soft">
              {seg(
                'emergency',
                'Emergency',
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>,
                urgency === 'emergency',
                'bg-gradient-to-b from-red-50 to-red-100/90 text-red-900',
              )}
              {seg(
                'today',
                'Today',
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>,
                urgency === 'today',
                'bg-gradient-to-b from-amber/25 to-amber/10 text-charcoal',
              )}
              {seg(
                'week',
                'This week',
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>,
                urgency === 'week',
                'bg-gradient-to-b from-mint to-surface text-primary-dark',
              )}
            </div>
          </div>

          <button type="submit" className="relative mt-8 w-full fl-btn-primary !py-4 !text-[16px]">
            <span className="relative z-10">Find trusted pros</span>
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 opacity-0 transition duration-300 hover:opacity-100" />
          </button>
        </form>
      </div>
    </div>
  )
}

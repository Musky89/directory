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

  const seg = (key: Urgency, label: string, icon: ReactNode, activeClass: string) => (
    <button
      type="button"
      key={key}
      onClick={() => setUrgency(key)}
      className={[
        'flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
        urgency === key ? activeClass : 'border border-transparent text-charcoal/55 hover:bg-white/70',
      ].join(' ')}
    >
      {icon}
      {label}
    </button>
  )

  return (
    <form
      onSubmit={onSubmit}
      className="relative z-10 mx-auto max-w-5xl rounded-[1.25rem] border border-border-ui bg-white p-4 shadow-float sm:p-6"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-charcoal/45">Start a fix brief</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-charcoal/55">What needs fixing?</span>
          <div className="relative mt-1.5">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/35">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </span>
            <input
              value={what}
              onChange={(e) => setWhat(e.target.value)}
              placeholder="Burst pipe, no hot water…"
              className="w-full rounded-xl border border-border-ui bg-page py-3 pl-11 pr-3 text-[15px] outline-none ring-primary/25 transition focus:bg-white focus:ring-2"
            />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-charcoal/55">Where are you?</span>
          <div className="relative mt-1.5">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/35">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
              </svg>
            </span>
            <input
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              placeholder="Umhlanga, Durban North…"
              className="w-full rounded-xl border border-border-ui bg-page py-3 pl-11 pr-3 text-[15px] outline-none ring-primary/25 transition focus:bg-white focus:ring-2"
            />
          </div>
        </label>
      </div>

      <div className="mt-4">
        <span className="text-xs font-semibold text-charcoal/55">How urgent is it?</span>
        <div className="mt-2 flex gap-2 rounded-2xl border border-border-ui bg-page p-1.5">
          {seg(
            'emergency',
            'Emergency',
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            </svg>,
            'border border-red-200 bg-red-50 text-red-800 shadow-sm',
          )}
          {seg(
            'today',
            'Today',
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>,
            'border border-amber/30 bg-amber/15 text-charcoal shadow-sm',
          )}
          {seg(
            'week',
            'This week',
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>,
            'border border-primary/25 bg-mint text-primary-dark shadow-sm',
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-primary py-3.5 text-[15px] font-bold text-white shadow-sm transition hover:bg-primary-dark active:scale-[0.99]"
      >
        Find trusted pros
      </button>
    </form>
  )
}

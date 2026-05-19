import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FlowStepper } from '../components/FlowStepper'
import { categories, providerThumbUrl, providers, suburbs } from '../data/mockData'

const STEPS = [
  { key: 'category', label: 'Service', short: 'Service' },
  { key: 'details', label: 'Job details', short: 'Details' },
  { key: 'location', label: 'Where & when', short: 'Where' },
  { key: 'contact', label: 'Your contact', short: 'You' },
  { key: 'matches', label: 'Your matches', short: 'Match' },
]

type QuoteData = {
  category: string
  description: string
  urgency: string
  location: string
  propertyType: string
  name: string
  whatsapp: string
}

const initial: QuoteData = {
  category: '',
  description: '',
  urgency: 'this-week',
  location: '',
  propertyType: 'house',
  name: '',
  whatsapp: '',
}

export function QuoteFlowPage() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<QuoteData>(initial)
  const update = <K extends keyof QuoteData>(k: K, v: QuoteData[K]) => setData((d) => ({ ...d, [k]: v }))

  const canContinue =
    (step === 0 && !!data.category) ||
    (step === 1 && data.description.length >= 10) ||
    (step === 2 && !!data.location) ||
    (step === 3 && !!data.name && data.whatsapp.length >= 9) ||
    step >= 4

  const matches = providers.filter((p) => !data.category || p.categoryId === data.category).slice(0, 3)

  return (
    <div className="bg-page pb-24">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-10 lg:pt-16">
        <span className="fl-section-kicker">Get a free quote</span>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Tell us what you need.{' '}
          <span className="text-gradient-brand">We’ll match 3 trusted pros.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted">60 seconds, no account, no spam. We pre-fill the WhatsApp message — you still hit send.</p>

        <FlowStepper steps={STEPS} current={step} onSelect={(i) => i < step && setStep(i)} />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="fl-card-elevated flex min-h-[420px] flex-col p-6 sm:p-8">
            {step === 0 && (
              <div>
                <p className="text-sm font-bold text-ink">What do you need help with?</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {categories.slice(0, 8).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => update('category', c.id)}
                      className={[
                        'rounded-2xl border px-4 py-3 text-left text-sm font-bold transition',
                        data.category === c.id
                          ? 'border-primary/40 bg-mint text-primary-dark'
                          : 'border-border bg-surface-2 text-ink hover:border-primary/25',
                      ].join(' ')}
                    >
                      {c.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <label className="text-sm font-bold text-ink">Describe the job</label>
                <textarea
                  value={data.description}
                  onChange={(e) => update('description', e.target.value)}
                  rows={5}
                  placeholder="e.g. Geyser leaking from the overflow pipe, started this morning…"
                  className="fl-input mt-3 !pl-4"
                />
                <p className="mt-4 text-sm font-bold text-ink">How urgent?</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    ['emergency', 'Emergency'],
                    ['today', 'Today'],
                    ['this-week', 'This week'],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => update('urgency', v)}
                      className={[
                        'rounded-full border px-4 py-2 text-sm font-bold',
                        data.urgency === v ? 'border-primary/40 bg-mint text-primary-dark' : 'border-border text-muted',
                      ].join(' ')}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-bold text-ink">Suburb or area</label>
                  <select
                    value={data.location}
                    onChange={(e) => update('location', e.target.value)}
                    className="fl-input mt-2 !pl-4"
                  >
                    <option value="">Select suburb…</option>
                    {suburbs.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}, {s.region}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Property type</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['house', 'apartment', 'complex', 'commercial'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => update('propertyType', t)}
                        className={[
                          'rounded-full border px-4 py-2 text-sm font-bold capitalize',
                          data.propertyType === t ? 'border-primary/40 bg-mint text-primary-dark' : 'border-border text-muted',
                        ].join(' ')}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-bold text-ink">Your name</label>
                  <input
                    value={data.name}
                    onChange={(e) => update('name', e.target.value)}
                    className="fl-input mt-2 !pl-4"
                    placeholder="First name is fine"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-ink">WhatsApp number</label>
                  <input
                    value={data.whatsapp}
                    onChange={(e) => update('whatsapp', e.target.value)}
                    className="fl-input mt-2 !pl-4"
                    placeholder="082 000 0000"
                  />
                  <p className="mt-2 text-xs text-subtle">We never share your number with pros you don’t choose.</p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="font-display text-xl font-bold text-ink">Your top 3 matches</p>
                <p className="mt-2 text-sm text-muted">Tap WhatsApp to send your brief — photos and suburb included.</p>
                <ul className="mt-6 space-y-4">
                  {matches.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center gap-4 rounded-2xl border border-border bg-surface-2/80 p-4"
                    >
                      <img src={providerThumbUrl(p)} alt="" className="h-14 w-14 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-ink">{p.name}</p>
                        <p className="text-xs text-muted">{p.responseTime}</p>
                      </div>
                      <a
                        href={`https://wa.me/${p.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fl-btn-primary shrink-0 !rounded-xl !px-4 !py-2.5 !text-sm"
                      >
                        WhatsApp
                      </a>
                    </li>
                  ))}
                </ul>
                <Link to="/search" className="mt-6 inline-block text-sm font-bold text-primary hover:underline">
                  Browse more pros →
                </Link>
              </div>
            )}

            {step < 4 && (
              <div className="mt-auto flex items-center justify-between gap-3 pt-8">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="fl-btn-secondary !rounded-xl !px-5 !py-2.5 !text-sm disabled:opacity-40"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="fl-btn-primary !rounded-xl !px-6 !py-2.5 !text-sm disabled:opacity-50"
                >
                  {step === 3 ? 'Find me 3 matches' : 'Continue'}
                </button>
              </div>
            )}
          </div>

          <aside className="fl-card-elevated hidden p-6 lg:block">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-subtle">Your brief</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-subtle">Service</dt>
                <dd className="font-bold text-ink">{categories.find((c) => c.id === data.category)?.name ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-subtle">Where</dt>
                <dd className="font-bold text-ink">{data.location || '—'}</dd>
              </div>
              <div>
                <dt className="text-subtle">Urgency</dt>
                <dd className="font-bold capitalize text-ink">{data.urgency.replace('-', ' ')}</dd>
              </div>
            </dl>
            <p className="mt-6 rounded-xl border border-primary/15 bg-mint/60 p-3 text-xs leading-relaxed text-primary-dark">
              No quote spam — you choose who to contact. Pay the business directly after the job.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}

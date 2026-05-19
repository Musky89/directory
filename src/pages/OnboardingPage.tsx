import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FlowStepper } from '../components/FlowStepper'
import { PricingCard } from '../components/PricingCard'
import { categories, pricingPlans, suburbs } from '../data/mockData'

const STEPS = [
  { key: 'business', label: 'Business', short: 'Biz' },
  { key: 'services', label: 'Services', short: 'Svc' },
  { key: 'areas', label: 'Areas', short: 'Area' },
  { key: 'verify', label: 'Verify', short: 'ID' },
  { key: 'plan', label: 'Plan', short: 'Plan' },
  { key: 'done', label: 'Done', short: 'Done' },
]

type OnboardingData = {
  businessName: string
  category: string
  description: string
  services: string[]
  serviceInput: string
  areas: string[]
  areaInput: string
  docs: { id: boolean; cipc: boolean; cert: boolean; address: boolean }
  plan: string
}

const initial: OnboardingData = {
  businessName: '',
  category: '',
  description: '',
  services: [],
  serviceInput: '',
  areas: ['Durban North'],
  areaInput: '',
  docs: { id: false, cipc: false, cert: false, address: false },
  plan: 'pro',
}

export function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<OnboardingData>(initial)

  const update = <K extends keyof OnboardingData>(k: K, v: OnboardingData[K]) =>
    setData((d) => ({ ...d, [k]: v }))

  const updateDoc = (k: keyof OnboardingData['docs'], v: boolean) =>
    setData((d) => ({ ...d, docs: { ...d.docs, [k]: v } }))

  const canContinue =
    (step === 0 && data.businessName.length >= 2 && !!data.category) ||
    (step === 1 && data.services.length >= 1) ||
    (step === 2 && data.areas.length >= 1) ||
    (step === 3 && data.docs.id && data.docs.address) ||
    step >= 4

  return (
    <div className="bg-page pb-24">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-10 lg:pt-16">
        <span className="fl-section-kicker">List your business</span>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Your FixLocal profile in{' '}
          <span className="text-gradient-brand">15 minutes.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Six quick steps. Once verified, your profile goes live to homeowners searching your suburbs.
        </p>

        <FlowStepper steps={STEPS} current={step} onSelect={(i) => i < step && setStep(i)} />

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          <div className="fl-card-elevated flex min-h-[480px] flex-col p-6 sm:p-8">
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-bold text-ink">Business name</label>
                  <input
                    value={data.businessName}
                    onChange={(e) => update('businessName', e.target.value)}
                    className="fl-input mt-2 !pl-4"
                    placeholder="e.g. Kings Plumbing"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-ink">Primary trade</label>
                  <select
                    value={data.category}
                    onChange={(e) => update('category', e.target.value)}
                    className="fl-input mt-2 !pl-4"
                  >
                    <option value="">Select trade…</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-ink">Short description</label>
                  <textarea
                    value={data.description}
                    onChange={(e) => update('description', e.target.value)}
                    rows={3}
                    className="fl-input mt-2 !pl-4"
                    placeholder="What makes your business different?"
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <label className="text-sm font-bold text-ink">Services you offer</label>
                <div className="mt-3 flex gap-2">
                  <input
                    value={data.serviceInput}
                    onChange={(e) => update('serviceInput', e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && data.serviceInput.trim()) {
                        e.preventDefault()
                        update('services', [...data.services, data.serviceInput.trim()])
                        update('serviceInput', '')
                      }
                    }}
                    className="fl-input flex-1 !pl-4"
                    placeholder="e.g. Burst geysers"
                  />
                  <button
                    type="button"
                    className="fl-btn-secondary !rounded-xl !px-4"
                    onClick={() => {
                      if (!data.serviceInput.trim()) return
                      update('services', [...data.services, data.serviceInput.trim()])
                      update('serviceInput', '')
                    }}
                  >
                    Add
                  </button>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {data.services.map((s) => (
                    <li key={s} className="flex items-center gap-1 rounded-full border border-border bg-surface-2 px-3 py-1 text-sm font-semibold">
                      {s}
                      <button
                        type="button"
                        className="text-subtle hover:text-ink"
                        onClick={() => update('services', data.services.filter((x) => x !== s))}
                        aria-label={`Remove ${s}`}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step === 2 && (
              <div>
                <label className="text-sm font-bold text-ink">Suburbs you cover</label>
                <select
                  value={data.areaInput}
                  onChange={(e) => {
                    const v = e.target.value
                    if (v && !data.areas.includes(v)) update('areas', [...data.areas, v])
                    update('areaInput', '')
                  }}
                  className="fl-input mt-2 !pl-4"
                >
                  <option value="">Add suburb…</option>
                  {suburbs.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {data.areas.map((a) => (
                    <li key={a} className="rounded-full bg-mint px-3 py-1 text-sm font-bold text-primary-dark">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted">Upload checks are simulated in this prototype — tick when you’re ready to submit.</p>
                {(
                  [
                    ['id', 'Smart ID or passport'],
                    ['address', 'Proof of service address'],
                    ['cipc', 'CIPC registration (if applicable)'],
                    ['cert', 'Trade certificate (PIRB, Wireman’s, etc.)'],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-surface-2/80 p-4"
                  >
                    <input
                      type="checkbox"
                      checked={data.docs[key]}
                      onChange={(e) => updateDoc(key, e.target.checked)}
                      className="h-5 w-5 rounded border-border text-primary"
                    />
                    <span className="font-semibold text-ink">{label}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="text-sm font-bold text-ink">Choose your plan</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {pricingPlans.slice(0, 3).map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => update('plan', plan.id)}
                      className={[
                        'rounded-2xl border p-4 text-left transition',
                        data.plan === plan.id ? 'border-primary/40 bg-mint ring-2 ring-primary/15' : 'border-border hover:border-primary/25',
                      ].join(' ')}
                    >
                      <p className="font-display font-bold text-ink">{plan.name}</p>
                      <p className="mt-1 text-2xl font-extrabold text-ink">
                        {plan.price}
                        <span className="text-sm font-semibold text-subtle">/{plan.period}</span>
                      </p>
                      <p className="mt-2 text-xs text-muted">{plan.tagline}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-mint text-3xl text-primary-dark">✓</span>
                <h2 className="mt-6 font-display text-2xl font-bold text-ink">You’re on the list!</h2>
                <p className="mt-3 text-muted">
                  We’ll review {data.businessName || 'your business'} within 2 business days. Meanwhile, explore your dashboard preview.
                </p>
                <Link to="/dashboard" className="mt-8 inline-flex fl-btn-primary !rounded-full !px-8">
                  Open dashboard preview
                </Link>
              </div>
            )}

            {step < 5 && (
              <div className="mt-auto flex justify-between gap-3 pt-8">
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
                  onClick={() => setStep((s) => Math.min(5, s + 1))}
                  className="fl-btn-primary !rounded-xl !px-6 !py-2.5 !text-sm disabled:opacity-50"
                >
                  {step === 4 ? 'Submit for review' : 'Continue'}
                </button>
              </div>
            )}
          </div>

          <aside className="hidden lg:block">
            <PricingCard
              name={pricingPlans.find((p) => p.id === data.plan)?.name ?? 'Pro'}
              price={pricingPlans.find((p) => p.id === data.plan)?.price ?? 'R99'}
              period="/month"
              description="Preview of your selected plan"
              features={pricingPlans.find((p) => p.id === data.plan)?.features.slice(0, 4) ?? []}
              highlighted={data.plan === 'pro'}
            />
          </aside>
        </div>
      </div>
    </div>
  )
}

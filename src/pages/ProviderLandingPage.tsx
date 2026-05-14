import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PricingCard } from '../components/PricingCard'

const faqs = [
  {
    q: 'Do I pay per lead?',
    a: 'No funny bidding wars on FixLocal. You choose a simple monthly plan for visibility and tools. Homeowners contact you directly.',
  },
  {
    q: 'What does verification include?',
    a: 'We check business details, IDs where needed, and keep an eye on review patterns. It’s not a guarantee of workmanship — always do your own checks too.',
  },
  {
    q: 'Can I start free?',
    a: 'Yes. The Free plan gets you a basic profile so you can see how enquiries come in before you upgrade.',
  },
  {
    q: 'How do WhatsApp clicks work?',
    a: 'We track taps so you can see what’s working in your dashboard. You reply on your own number — customers prefer it.',
  },
]

export function ProviderLandingPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-mint/40 to-cream">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-amber/25 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-trust">For trades & repair businesses</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Get found by customers in your area
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/70 sm:text-xl">
              FixLocal is built around how South Africans actually book trades: WhatsApp, voice notes, photos and a bit
              of trust. Your profile does the heavy lifting before you even say “howzit”.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-xl bg-trust px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-trust-dark"
              >
                Create your profile
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-bold text-charcoal transition hover:border-trust/40"
              >
                Compare plans
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Why list with us</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'WhatsApp-first enquiries',
                body: 'One tap from your profile to your chat — where quotes actually happen.',
              },
              {
                title: 'Reviews that read properly',
                body: 'Job-tagged feedback helps good operators stand out from fly-by-nights.',
              },
              {
                title: 'Affordable visibility',
                body: 'Start free, then step up when you want more reach and dashboard insights.',
              },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-cream/50 p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-charcoal">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-b border-border bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Straightforward pricing</h2>
            <p className="mt-3 text-charcoal/65">ZAR per month, billed monthly. Cancel anytime — we’re not locking you into nonsense.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <PricingCard
              name="Free"
              price="R0"
              period=""
              description="Try the platform and collect your first reviews."
              features={['Basic profile', 'WhatsApp & call button', 'Limited photos', 'Standard search placement']}
              ctaLabel="Start free"
            />
            <PricingCard
              name="Starter"
              price="R49"
              description="For sole traders who want a sharper profile."
              features={['Everything in Free', 'Extra service tags', 'Lead & click insights (30 days)', 'Review invites']}
              ctaLabel="Choose Starter"
            />
            <PricingCard
              name="Pro"
              price="R99"
              description="For busy teams that live on WhatsApp."
              features={['Everything in Starter', 'Priority search placement', 'Gallery & hours highlights', 'Response time badge']}
              highlighted
              ctaLabel="Choose Pro"
            />
            <PricingCard
              name="Featured"
              price="R199"
              description="Dominate your category in selected suburbs."
              features={['Everything in Pro', 'Homepage & category features', 'Map pin emphasis', 'Quarterly profile review call']}
              ctaLabel="Choose Featured"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Feature comparison</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-cream/80">
                  <th className="border-b border-border px-4 py-3 font-display text-charcoal">Feature</th>
                  {['Free', 'Starter', 'Pro', 'Featured'].map((h) => (
                    <th key={h} className="border-b border-border px-4 py-3 font-display text-charcoal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-charcoal/75">
                {[
                  ['WhatsApp & call CTAs', true, true, true, true],
                  ['Verified badge eligible', false, true, true, true],
                  ['Click & lead analytics', false, true, true, true],
                  ['Featured placements', false, false, false, true],
                  ['Profile completion coach', true, true, true, true],
                ].map((row) => (
                  <tr key={String(row[0])} className="odd:bg-white even:bg-cream/40">
                    <td className="border-b border-border px-4 py-3 font-medium text-charcoal">{row[0]}</td>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="border-b border-border px-4 py-3">
                        {typeof cell === 'boolean' ? (
                          cell ? (
                            <span className="text-trust">✓</span>
                          ) : (
                            <span className="text-charcoal/35">—</span>
                          )
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Example profile preview</h2>
            <p className="mt-3 text-charcoal/65">
              Clean hierarchy: who you are, what you fix, where you work, proof of work, and a fat green WhatsApp
              button.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
              <li>Hero strip with trade + verification</li>
              <li>Services as scannable tags</li>
              <li>Reviews with job context</li>
              <li>Quote form for customers who prefer typing</li>
            </ul>
            <Link to="/p/durban-north-plumbing-co" className="mt-8 inline-flex font-semibold text-trust hover:underline">
              View live-style demo profile →
            </Link>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-float">
            <div className="h-28 bg-gradient-to-br from-trust to-trust-dark" />
            <div className="space-y-3 p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-charcoal/45">Plumbing</p>
              <p className="font-display text-xl font-bold text-charcoal">Durban North Plumbing Co.</p>
              <p className="text-sm text-charcoal/65">4.9 · 186 reviews · Durban North</p>
              <div className="flex gap-2">
                <span className="rounded-full bg-mint px-2 py-0.5 text-xs font-semibold text-trust">Verified</span>
                <span className="rounded-full bg-cream px-2 py-0.5 text-xs font-medium text-charcoal/60">Usually within 20 min</span>
              </div>
              <div className="flex gap-2 pt-2">
                <span className="flex-1 rounded-xl bg-[#25D366] py-2.5 text-center text-xs font-bold text-white">WhatsApp</span>
                <span className="flex-1 rounded-xl border border-border py-2.5 text-center text-xs font-bold text-charcoal">Call</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-charcoal sm:text-3xl">FAQ</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i
              return (
                <div key={f.q} className="overflow-hidden rounded-2xl border border-border bg-cream/40">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-semibold text-charcoal">{f.q}</span>
                    <span className="text-charcoal/45">{open ? '−' : '+'}</span>
                  </button>
                  {open && <p className="border-t border-border px-5 pb-4 pt-0 text-sm leading-relaxed text-charcoal/70">{f.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-14 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Ready to show up where people search?</h2>
          <p className="mt-3 text-white/65">Create your profile in a few minutes. You can polish it as you go.</p>
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-amber px-8 py-3.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-amber-dark hover:text-white"
          >
            Create profile
          </Link>
        </div>
      </section>
    </div>
  )
}

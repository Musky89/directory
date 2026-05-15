import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PricingCard } from '../components/PricingCard'

const IMG_TRADIE = 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1100&q=80'

const faqs = [
  {
    q: 'Do I pay per lead?',
    a: 'No auctions. You pick a monthly plan for visibility and tools — homeowners contact you directly on WhatsApp.',
  },
  {
    q: 'What does verification include?',
    a: 'We verify identity and business details where possible, and monitor reviews for patterns that look off.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Plans are month-to-month unless you choose an annual discount later.',
  },
  {
    q: 'How do WhatsApp clicks work?',
    a: 'We count taps so you can see what’s converting. You reply on your own number — customers prefer it.',
  },
]

export function ProviderLandingPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="bg-page">
      <section className="border-b border-border-ui bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
          <div className="order-2 lg:order-1">
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Get found by customers in your area.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/70">
              A professional profile that builds trust, brings you WhatsApp enquiries and helps your business grow.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Look professional',
                  body: 'Build trust with a verified business profile and clear service tags.',
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  ),
                },
                {
                  title: 'More enquiries',
                  body: 'Get WhatsApp messages from homeowners searching your suburbs.',
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
                },
                {
                  title: 'Collect reviews',
                  body: 'Build your reputation with job-tagged feedback after completed work.',
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />,
                },
                {
                  title: 'Affordable',
                  body: 'Plans from R99/month — no long contracts in the way.',
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
                },
              ].map((x) => (
                <div key={x.title} className="rounded-2xl border border-border-ui bg-page p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      {x.icon}
                    </svg>
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-charcoal">{x.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{x.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-primary-dark"
              >
                Create your profile
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-xl border border-border-ui bg-white px-6 py-3.5 text-sm font-extrabold text-charcoal hover:border-primary/35"
              >
                View pricing
              </a>
            </div>
          </div>

          <div className="order-1 overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 lg:order-2">
            <img src={IMG_TRADIE} alt="" className="aspect-[4/5] w-full object-cover sm:aspect-[16/11] lg:aspect-[4/5]" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-28 border-b border-border-ui py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Simple plans. No contracts.</h2>
            <p className="mt-3 text-charcoal/65">Pick what matches your pipeline — upgrade when enquiries pick up.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <PricingCard
              name="Free"
              price="R0"
              description="Basic listing for your business."
              features={['Business name & contact', 'Service area', 'Basic profile']}
              checkTone="neutral"
              ctaVariant="outline"
              ctaLabel="Get started"
            />
            <PricingCard
              name="Verified"
              planBadge="Verified"
              price="R99"
              description="Build trust and get found."
              features={['Verified badge', 'Photos & services', 'WhatsApp button', 'Collect reviews']}
              ctaLabel="Get started"
            />
            <PricingCard
              name="Pro"
              planBadge="Pro"
              planBadgeTone="amber"
              price="R199"
              description="Get more visibility & enquiries."
              features={['Everything in Verified', 'Higher search ranking', 'Profile insights', 'Response time tracking']}
              ctaLabel="Get started"
            />
            <PricingCard
              name="Featured"
              planBadge="Featured"
              planBadgeTone="yellow"
              price="R399"
              description="Stand out in your area."
              features={['Everything in Pro', 'Featured in top results', '“Available today” badge', 'Priority support']}
              ctaLabel="Get started"
              className="border-amber/45 shadow-lg ring-2 ring-amber/25"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border-ui bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-charcoal sm:text-3xl">FAQ</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i
              return (
                <div key={f.q} className="overflow-hidden rounded-2xl border border-border-ui bg-page">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-semibold text-charcoal">{f.q}</span>
                    <span className="text-charcoal/45">{open ? '−' : '+'}</span>
                  </button>
                  {open && <p className="border-t border-border-ui px-5 pb-4 pt-0 text-sm leading-relaxed text-charcoal/70">{f.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal sm:text-3xl">Ready to show up where people search?</h2>
          <p className="mt-3 text-charcoal/65">Create your profile in a few minutes — you can polish it as you go.</p>
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-primary px-8 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-primary-dark"
          >
            Create profile
          </Link>
        </div>
      </section>
    </div>
  )
}

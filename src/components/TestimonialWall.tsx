const quotes = [
  {
    quote:
      'I sent photos on WhatsApp at 6pm. Kings Plumbing quoted clearly, arrived when they said, and left the kitchen spotless.',
    name: 'Tshepo M.',
    meta: 'Burst pipe · Durban North',
    rating: 5,
  },
  {
    quote:
      'Finally a directory that doesn’t sell my number. I picked who to message — the reviews actually matched the experience.',
    name: 'Anika R.',
    meta: 'Geyser repair · Umhlanga',
    rating: 5,
  },
  {
    quote:
      'The call-out range was close to what I paid. No weird surprises, and the pro had PIRB proof on his profile.',
    name: 'Jared V.',
    meta: 'DB trip · Sea Point',
    rating: 5,
  },
]

export function TestimonialWall() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-gradient-to-b from-surface via-page to-surface py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-amber/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-subtle">Neighbour voices</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Built for the way South Africans actually hire a tradie.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-border bg-surface p-8 shadow-lg ring-1 ring-black/[0.03] transition duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 text-[7rem] font-display font-bold leading-none text-primary/[0.07] transition duration-500 group-hover:text-primary/[0.11]">
                “
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: q.rating }).map((_, i) => (
                  <svg key={i} className="h-4 w-4 text-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="relative mt-5 flex-1 text-[17px] font-medium leading-relaxed text-ink/90">
                {q.quote}
              </blockquote>
              <figcaption className="relative mt-8 border-t border-border pt-6">
                <p className="font-display text-base font-bold text-ink">{q.name}</p>
                <p className="mt-1 text-sm text-muted">{q.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

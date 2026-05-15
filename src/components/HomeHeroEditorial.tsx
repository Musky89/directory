type HomeHeroEditorialProps = {
  imageUrl: string
}

const avatarColors = ['from-violet-500 to-purple-600', 'from-sky-500 to-blue-600', 'from-amber-500 to-orange-600', 'from-emerald-500 to-teal-600', 'from-rose-500 to-pink-600']

export function HomeHeroEditorial({ imageUrl }: HomeHeroEditorialProps) {
  return (
    <section className="relative min-h-[min(88vh,880px)] overflow-hidden border-b border-border">
      <div className="fixlocal-mesh absolute inset-0" />
      <div className="fixlocal-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="fixlocal-noise pointer-events-none absolute inset-0 mix-blend-multiply opacity-[0.22]" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-primary/[0.11] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-amber/[0.12] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative mx-auto max-w-[90rem] px-4 pb-44 pt-12 sm:px-6 sm:pb-48 sm:pt-16 lg:px-12 lg:pb-52 lg:pt-20">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className="fl-hero-reveal max-w-xl lg:col-span-5">
            <span className="fl-section-kicker">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_rgba(34,197,94,0.7)]" />
              Trusted across KZN · WC · GP
            </span>

            <h1 className="mt-8 font-display text-[2.75rem] font-bold leading-[0.98] tracking-[-0.045em] text-ink text-balance sm:text-6xl lg:text-[clamp(3.25rem,4.2vw,4.75rem)]">
              Something{' '}
              <span className="relative inline-block">
                <span className="relative z-10">broken</span>
                <span
                  className="absolute -inset-x-1 -inset-y-1 -skew-y-1 rounded-xl bg-gradient-to-r from-primary/25 via-primary/15 to-emerald-400/20"
                  aria-hidden
                />
              </span>{' '}
              at home?
            </h1>

            <p className="mt-6 max-w-lg text-2xl font-semibold leading-snug tracking-tight text-gradient-brand sm:text-[1.65rem]">
              Find a trusted local pro near you.
            </p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Verified plumbers, electricians, geyser specialists and repair pros — ready on WhatsApp when you need help.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-border/70 pt-10">
              <div className="flex -space-x-3">
                {['TM', 'AR', 'JV', 'KL', 'SP'].map((ini, i) => (
                  <span
                    key={ini}
                    className={`relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${avatarColors[i]} text-[11px] font-bold text-white shadow-lg ring-2 ring-surface`}
                    title="Recent homeowners"
                  >
                    {ini}
                  </span>
                ))}
              </div>
              <div>
                <p className="font-display text-3xl font-bold tracking-tight text-ink">2,400+</p>
                <p className="text-sm font-semibold text-muted">briefs this month</p>
              </div>
              <div className="hidden h-12 w-px bg-border sm:block" />
              <div className="flex items-center gap-2">
                <div className="flex text-amber">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">4.9</p>
                  <p className="text-xs font-semibold text-muted">avg. experience rating</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-14 lg:col-span-7 lg:mt-0">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2.75rem] bg-gradient-to-tr from-primary/25 via-transparent to-amber/20 opacity-90 blur-3xl sm:-inset-10"
            />

            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="grid h-[400px] grid-cols-6 grid-rows-5 gap-3 sm:h-[460px] lg:h-[520px]">
                <div className="relative col-span-4 row-span-5 overflow-hidden rounded-[1.85rem] shadow-2xl ring-1 ring-black/[0.08]">
                  <img
                    src={imageUrl}
                    alt=""
                    className="h-full w-full scale-[1.02] object-cover transition duration-[1.2s] ease-out hover:scale-105"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/15 via-transparent to-transparent" />
                  <p className="pointer-events-none absolute bottom-5 left-5 max-w-[12rem] font-display text-sm font-bold leading-snug text-white/90 drop-shadow-md sm:bottom-6 sm:left-6 sm:max-w-xs sm:text-base">
                    Real homes. Real call-outs. One clear brief.
                  </p>
                </div>

                <div className="relative col-span-2 row-span-2 flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-navy-mid to-navy-deep p-4 text-white shadow-xl ring-1 ring-white/10">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/45">Avg. response</span>
                  <div>
                    <p className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">
                      8<span className="text-xl font-semibold text-white/70">m</span>
                    </p>
                    <p className="mt-2 text-[11px] font-medium leading-snug text-white/55">Across verified pros in your corridor</p>
                  </div>
                </div>

                <div className="col-span-2 row-span-2 flex flex-col justify-between rounded-2xl border border-border bg-surface/95 p-4 shadow-lg backdrop-blur-md">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-subtle">From</span>
                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">R450</p>
                    <p className="mt-1 text-[11px] font-semibold leading-snug text-muted">Typical plumber call-out (guide)</p>
                  </div>
                </div>

                <div className="col-span-2 row-span-1 flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-gradient-to-r from-mint/90 to-surface px-3 py-2 text-center shadow-md">
                  <svg className="h-5 w-5 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-primary-dark">WhatsApp-first</span>
                </div>
              </div>

              <div className="absolute -bottom-10 left-0 right-0 sm:-bottom-12 lg:-bottom-14">
                <div className="fl-glass rounded-[1.4rem] p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-subtle">Live brief</p>
                      <p className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">Geyser leaking · Umhlanga</p>
                      <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-mint/90 px-3 py-1.5 text-[12px] font-bold text-primary-dark shadow-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                        Available today
                      </span>
                    </div>
                    <a
                      href="https://wa.me/27820001122"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-whatsapp to-[#1ebe5d] text-white shadow-lg shadow-whatsapp/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                      aria-label="WhatsApp"
                    >
                      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </a>
                  </div>
                  <dl className="mt-5 grid gap-2 sm:grid-cols-3">
                    {[
                      ['Verified pros', '4 nearby'],
                      ['Typical call-out', 'R450 – R850'],
                      ['Fastest response', '8 min'],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-border/80 bg-surface-2/90 px-3 py-2.5 shadow-inner-soft">
                        <dt className="text-[10px] font-extrabold uppercase tracking-wider text-subtle">{k}</dt>
                        <dd className="mt-0.5 font-display text-base font-bold text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

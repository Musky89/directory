import { Link } from 'react-router-dom'
import { getCategoryById, getProviderTrustTags, providerThumbUrl, type Provider } from '../data/mockData'

function waLink(num: string) {
  return `https://wa.me/${num.replace(/\D/g, '')}`
}

type SearchResultRowProps = {
  provider: Provider
}

export function SearchResultRow({ provider }: SearchResultRowProps) {
  const cat = getCategoryById(provider.categoryId)
  const thumb = providerThumbUrl(provider)
  const callout =
    provider.calloutMin != null && provider.calloutMax != null
      ? `R${provider.calloutMin} – R${provider.calloutMax}`
      : 'Call-out on request'
  const respond =
    provider.responseMinutes != null
      ? `Responds in ${provider.responseMinutes} min`
      : provider.responseTime.replace(/^Usually /i, '')

  return (
    <article
      className={[
        'group relative overflow-hidden rounded-[1.5rem] border bg-surface shadow-md ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl',
        provider.bestMatch
          ? 'border-featured-border/80 bg-gradient-to-br from-featured via-surface to-surface'
          : 'border-border hover:border-primary/15',
      ].join(' ')}
    >
      {provider.bestMatch && (
        <div className="relative border-b border-amber/25 bg-gradient-to-r from-amber/15 via-amber/5 to-transparent px-5 py-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-dark">Best match</span>
        </div>
      )}
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-stretch sm:gap-6 sm:p-6">
        <div className="relative h-44 shrink-0 overflow-hidden rounded-2xl shadow-inner-soft ring-1 ring-black/[0.04] sm:h-auto sm:w-48">
          <img src={thumb} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent opacity-60" />
          {provider.verified && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-surface/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-primary shadow-md backdrop-blur-sm">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Verified
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{provider.name}</h2>
            <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted ring-1 ring-border">{cat?.name}</span>
          </div>
          <p className="mt-2 flex items-center gap-2 text-[14px] text-muted">
            <svg className="h-4 w-4 shrink-0 text-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
            </svg>
            <span className="truncate">{provider.areasServed.slice(0, 3).join(', ')}</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-ink">
              <svg className="h-4 w-4 text-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {provider.rating.toFixed(1)}{' '}
              <span className="font-semibold text-muted">({provider.reviewCount})</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold text-ink">{respond}</span>
            </span>
            <span className="font-extrabold text-ink">Call-out: {callout}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {getProviderTrustTags(provider)
              .slice(0, 4)
              .map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-surface-2/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-muted"
                >
                  {t}
                </span>
              ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:w-[210px]">
          <a
            href={waLink(provider.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-whatsapp to-[#1ebe5d] py-3.5 text-sm font-extrabold text-white shadow-lg shadow-whatsapp/20 transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
          <Link
            to={`/p/${provider.slug}`}
            className="fl-btn-secondary !rounded-2xl !py-3.5 !text-sm"
          >
            View profile
          </Link>
        </div>
      </div>
    </article>
  )
}

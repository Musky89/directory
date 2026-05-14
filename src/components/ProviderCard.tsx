import { Link } from 'react-router-dom'
import type { Provider } from '../data/mockData'
import { getCategoryById } from '../data/mockData'
import { TrustBadge } from './TrustBadge'

function waLink(num: string) {
  const digits = num.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}

function telLink(num: string) {
  return `tel:${num.replace(/\s/g, '')}`
}

type ProviderCardProps = {
  provider: Provider
  className?: string
}

export function ProviderCard({ provider, className = '' }: ProviderCardProps) {
  const cat = getCategoryById(provider.categoryId)
  const [c1, c2, c3] = provider.galleryColors

  return (
    <article
      className={[
        'flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-trust/20 hover:shadow-float',
        className,
      ].join(' ')}
    >
      <div className="relative h-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: `linear-gradient(135deg, ${c1} 0%, ${c2} 45%, ${c3} 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-white/90">{cat?.name ?? 'Pro'}</p>
            <h3 className="font-display text-lg font-bold leading-snug text-white drop-shadow-sm">
              {provider.name}
            </h3>
          </div>
          {provider.verified && (
            <span className="shrink-0 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-trust shadow-sm">
              Verified
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-trust">
            <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {provider.rating.toFixed(1)}
          </span>
          <span className="text-xs text-charcoal/55">{provider.reviewCount} reviews</span>
          <TrustBadge variant="response" label={provider.responseTime} className="hidden sm:inline-flex" />
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-charcoal/70">{provider.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {provider.services.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-md border border-border bg-cream/80 px-2 py-0.5 text-[11px] font-medium text-charcoal/70"
            >
              {s}
            </span>
          ))}
          {provider.services.length > 3 && (
            <span className="rounded-md bg-charcoal/5 px-2 py-0.5 text-[11px] font-medium text-charcoal/50">
              +{provider.services.length - 3}
            </span>
          )}
        </div>

        <p className="text-xs text-charcoal/50">
          <span className="font-medium text-charcoal/65">Areas:</span> {provider.areasServed.slice(0, 3).join(', ')}
          {provider.areasServed.length > 3 ? '…' : ''}
        </p>

        <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center">
          <a
            href={waLink(provider.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 active:scale-[0.99]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
          <a
            href={telLink(provider.phone)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-white py-2.5 text-sm font-semibold text-charcoal transition hover:border-trust/40 hover:bg-cream/80"
          >
            <svg className="h-4 w-4 text-charcoal/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call
          </a>
          <Link
            to={`/p/${provider.slug}`}
            className="inline-flex items-center justify-center rounded-xl bg-charcoal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal/90 sm:px-5"
          >
            Profile
          </Link>
        </div>
      </div>
    </article>
  )
}

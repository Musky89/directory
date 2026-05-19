import type { Review } from '../data/mockData'

type ReviewCardProps = {
  review: Review
  className?: string
}

function fmt(d: string) {
  try {
    return new Intl.DateTimeFormat('en-ZA', { dateStyle: 'medium' }).format(new Date(d))
  } catch {
    return d
  }
}

export function ReviewCard({ review, className = '' }: ReviewCardProps) {
  return (
    <figure
      className={[
        'rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:border-trust/20 hover:shadow-card',
        className,
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-3">
        <figcaption className="font-semibold text-charcoal">{review.author}</figcaption>
        <time className="text-xs text-charcoal/45" dateTime={review.date}>
          {fmt(review.date)}
        </time>
      </div>
      {review.jobType && <p className="mt-1 text-xs font-medium text-trust">{review.jobType}</p>}
      <div className="mt-2 flex gap-0.5" aria-label={`${review.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={i < review.rating ? 'h-4 w-4 text-amber' : 'h-4 w-4 text-border'}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-charcoal/75">
        <p>“{review.text}”</p>
      </blockquote>
    </figure>
  )
}

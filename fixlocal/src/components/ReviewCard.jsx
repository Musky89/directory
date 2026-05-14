import Stars from "./Stars.jsx";
import Avatar from "./Avatar.jsx";

export default function ReviewCard({ review, variant = "default" }) {
  return (
    <article
      className={`card p-5 ${variant === "compact" ? "" : "md:p-6"} flex flex-col gap-3`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar name={review.author} size={40} />
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate">{review.author}</div>
            <div className="text-[11px] text-charcoal/50">
              {review.suburb} · {review.date || ""}
            </div>
          </div>
        </div>
        <Stars rating={review.rating} />
      </div>
      <p className="text-sm text-charcoal/80 leading-relaxed">{review.body}</p>
      {(review.job || review.providerName) && (
        <div className="pt-3 border-t border-soft text-[11px] text-charcoal/50">
          {review.job && (
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-trust" />
              {review.job}
            </span>
          )}
          {review.providerName && (
            <span className="ml-3">via <span className="font-semibold text-charcoal/70">{review.providerName}</span></span>
          )}
        </div>
      )}
    </article>
  );
}

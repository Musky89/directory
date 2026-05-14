import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";
import Stars from "./Stars.jsx";
import TrustBadge from "./TrustBadge.jsx";
import ProviderCover from "./ProviderCover.jsx";

export default function ProviderCard({ provider, layout = "list" }) {
  const isCompact = layout === "compact";

  return (
    <article
      className={`card card-hover overflow-hidden flex flex-col ${
        layout === "grid" ? "" : "md:flex-row"
      }`}
    >
      <div
        className={`relative shrink-0 ${
          layout === "grid"
            ? "h-40 w-full"
            : "h-40 md:h-auto md:w-56 md:min-h-[200px] m-3 md:mr-0"
        }`}
      >
        <ProviderCover provider={provider} className="h-full" />
        {provider.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-amber px-2.5 py-1 text-[11px] font-bold text-charcoal shadow-soft">
            ★ Featured
          </span>
        )}
      </div>

      <div className="flex-1 p-5 md:p-6 flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/provider/${provider.id}`}
                className="font-display text-lg sm:text-xl font-bold leading-tight text-charcoal hover:text-trust-700 transition truncate"
              >
                {provider.name}
              </Link>
              {provider.verified && <TrustBadge variant="verified" />}
            </div>
            <div className="mt-1 text-sm text-charcoal/60">
              {provider.category} ·{" "}
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} className="text-charcoal/40" />
                {provider.area}
              </span>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-center gap-1.5">
              <Stars rating={provider.rating} />
              <span className="text-sm font-semibold">{provider.rating.toFixed(1)}</span>
            </div>
            <div className="text-[11px] text-charcoal/50">{provider.reviewCount} reviews</div>
          </div>
        </div>

        {!isCompact && (
          <p className="mt-3 text-sm text-charcoal/70 leading-relaxed line-clamp-2">
            {provider.shortDescription}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {provider.tags.slice(0, 3).map((t) => (
            <span key={t} className="chip-mint">
              {t}
            </span>
          ))}
          {provider.emergency && (
            <span className="chip-amber">⚡ Emergency</span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-charcoal/60">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {provider.responseTime}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            🛠 {provider.yearsActive} yrs active
          </span>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/${provider.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp text-sm"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href={`tel:${provider.phone.replace(/\s/g, "")}`}
              className="btn-ghost text-sm"
            >
              <Phone size={16} />
              Call
            </a>
          </div>
          <Link
            to={`/provider/${provider.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-charcoal hover:text-trust-700 transition"
          >
            View profile
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

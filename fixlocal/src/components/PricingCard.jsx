import { Check, X } from "lucide-react";

export default function PricingCard({ plan }) {
  const isHighlight = plan.highlight;
  return (
    <div
      className={`relative rounded-2xl p-6 lg:p-7 flex flex-col h-full transition-all duration-200 ${
        isHighlight
          ? "bg-charcoal text-white border border-charcoal shadow-cardHover scale-[1.01]"
          : "bg-white text-charcoal border border-soft shadow-card hover:shadow-cardHover"
      }`}
    >
      {plan.badge && (
        <span
          className={`absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
            isHighlight ? "bg-amber text-charcoal" : "bg-trust text-white"
          }`}
        >
          ★ {plan.badge}
        </span>
      )}

      <div className="flex items-baseline justify-between">
        <h3
          className={`font-display text-xl font-bold ${
            isHighlight ? "text-white" : "text-charcoal"
          }`}
        >
          {plan.name}
        </h3>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline gap-1">
          <span className="font-display text-4xl font-extrabold tracking-tight">
            {plan.price}
          </span>
          <span className={`text-sm ${isHighlight ? "text-white/60" : "text-charcoal/50"}`}>
            {plan.period}
          </span>
        </div>
        <p className={`mt-2 text-sm ${isHighlight ? "text-white/70" : "text-charcoal/60"}`}>
          {plan.tagline}
        </p>
      </div>

      <ul className="mt-6 space-y-2.5 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span
              className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full ${
                isHighlight ? "bg-trust text-white" : "bg-mint text-trust-700"
              }`}
            >
              <Check size={13} strokeWidth={3} />
            </span>
            <span className={isHighlight ? "text-white/90" : "text-charcoal/80"}>{f}</span>
          </li>
        ))}
        {plan.notIncluded?.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span
              className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full ${
                isHighlight ? "bg-white/10 text-white/40" : "bg-soft text-charcoal/40"
              }`}
            >
              <X size={13} strokeWidth={3} />
            </span>
            <span className={isHighlight ? "text-white/40 line-through" : "text-charcoal/35 line-through"}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`mt-7 ${
          isHighlight
            ? "btn-amber w-full justify-center"
            : "btn-ghost w-full justify-center border-charcoal/20 hover:border-charcoal"
        }`}
      >
        {plan.cta}
      </button>
    </div>
  );
}

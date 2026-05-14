import { TrendingUp } from "lucide-react";

export default function DashboardMetric({
  label,
  value,
  delta,
  period,
  icon: Icon,
  accent = "trust",
}) {
  const accents = {
    trust: "bg-mint text-trust-700",
    amber: "bg-amber-50 text-amber-600",
    dark: "bg-charcoal text-cream",
  };
  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          {Icon ? <Icon size={18} strokeWidth={2.2} /> : <TrendingUp size={18} />}
        </span>
        {delta && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5">
            <TrendingUp size={12} />
            {delta}
          </span>
        )}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-charcoal/50 font-semibold">
          {label}
        </div>
        <div className="mt-1 font-display text-3xl font-extrabold tracking-tight">
          {value}
        </div>
        {period && <div className="text-[11px] text-charcoal/50 mt-1">{period}</div>}
      </div>
    </div>
  );
}

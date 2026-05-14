import { Link } from "react-router-dom";
import {
  Droplets,
  Zap,
  Wrench,
  Hammer,
  PaintRoller,
  WashingMachine,
  DoorOpen,
  Home,
  Umbrella,
  Wind,
  ArrowUpRight,
} from "lucide-react";

const iconMap = {
  Droplets,
  Zap,
  Wrench,
  Hammer,
  PaintRoller,
  WashingMachine,
  DoorOpen,
  Home,
  Umbrella,
  Wind,
};

export default function CategoryCard({ category, variant = "default" }) {
  const Icon = iconMap[category.icon] || Wrench;

  if (variant === "compact") {
    return (
      <Link
        to={`/search?cat=${category.slug}`}
        className="card card-hover group flex items-center gap-3 px-4 py-3 min-w-max"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-mint text-trust-700">
          <Icon size={18} strokeWidth={2.2} />
        </span>
        <div>
          <div className="text-sm font-semibold text-charcoal leading-tight">
            {category.name}
          </div>
          <div className="text-[11px] text-charcoal/50">{category.count} pros</div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/search?cat=${category.slug}`}
      className="card card-hover group relative p-5 flex flex-col gap-4 overflow-hidden"
    >
      <div className="absolute inset-x-0 -top-px h-1 bg-gradient-to-r from-trust/0 via-trust/60 to-trust/0 opacity-0 group-hover:opacity-100 transition" />
      <div className="flex items-start justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-trust-700 group-hover:bg-trust group-hover:text-white transition">
          <Icon size={22} strokeWidth={2.2} />
        </span>
        <ArrowUpRight
          size={18}
          className="text-charcoal/30 group-hover:text-charcoal transition"
        />
      </div>
      <div>
        <div className="font-display text-lg font-bold leading-tight">
          {category.name}
        </div>
        <p className="mt-1 text-sm text-charcoal/60 leading-snug">{category.blurb}</p>
      </div>
      <div className="mt-auto flex items-center justify-between text-xs">
        <span className="text-charcoal/50">{category.count} verified pros</span>
        <span className="text-trust-700 font-semibold group-hover:translate-x-0.5 transition">
          Browse →
        </span>
      </div>
    </Link>
  );
}

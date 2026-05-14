import { BadgeCheck, ShieldCheck, Star, Zap, Clock } from "lucide-react";

const variants = {
  verified: {
    Icon: BadgeCheck,
    label: "Verified",
    cls: "bg-mint text-trust-700 border-trust/20",
  },
  pirb: {
    Icon: ShieldCheck,
    label: "PIRB certified",
    cls: "bg-mint text-trust-700 border-trust/20",
  },
  topRated: {
    Icon: Star,
    label: "Top rated",
    cls: "bg-amber-50 text-amber-600 border-amber/30",
  },
  emergency: {
    Icon: Zap,
    label: "24/7 Emergency",
    cls: "bg-amber-50 text-amber-600 border-amber/30",
  },
  fastReply: {
    Icon: Clock,
    label: "Fast replies",
    cls: "bg-white text-charcoal/80 border-soft",
  },
};

export default function TrustBadge({ variant = "verified", label, className = "" }) {
  const v = variants[variant] || variants.verified;
  const Icon = v.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${v.cls} ${className}`}
    >
      <Icon size={13} strokeWidth={2.5} />
      {label || v.label}
    </span>
  );
}

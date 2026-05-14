import { Link } from "react-router-dom";

export default function Logo({ className = "", compact = false, dark = false }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-charcoal text-white shadow-soft transition-transform group-hover:scale-105">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 19 L12 5 L20 19 Z" fill="#F6A623" />
          <path d="M9.5 13 L14.5 13" stroke="#0A0F1A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="2.2" fill="#F8F5EF" />
        </svg>
        <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-trust ring-2 ring-cream animate-pulseDot" />
      </span>
      {!compact && (
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            dark ? "text-white" : "text-charcoal"
          }`}
        >
          Fix<span className="text-trust">Local</span>
        </span>
      )}
    </Link>
  );
}

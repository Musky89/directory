import { Link } from "react-router-dom";

export default function Logo({ className = "", compact = false }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2 group ${className}`}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-charcoal text-white shadow-soft">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 19 L12 5 L20 19 Z"
            fill="#F6A623"
          />
          <circle cx="12" cy="16.5" r="2.2" fill="#F8F5EF" />
        </svg>
        <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-trust ring-2 ring-cream animate-pulseDot" />
      </span>
      {!compact && (
        <span className="font-display text-xl font-extrabold tracking-tight text-charcoal">
          Fix<span className="text-trust">Local</span>
        </span>
      )}
    </Link>
  );
}

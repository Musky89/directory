// Fabricated SA-press style logos for visual credibility in the prototype.
// Pure SVG wordmarks with a consistent monoline aesthetic.

const LOGOS = [
  { name: "Sunday Times" },
  { name: "News24" },
  { name: "Daily Maverick" },
  { name: "TechCrunch ZA" },
  { name: "BizCommunity" },
  { name: "Mail & Guardian" },
  { name: "EWN" },
  { name: "Ventureburn" },
];

function LogoWord({ name }) {
  return (
    <span
      className="shrink-0 inline-flex items-center font-serif italic text-lg sm:text-xl tracking-tight text-charcoal/55 hover:text-charcoal transition whitespace-nowrap"
      style={{ letterSpacing: "-0.01em" }}
    >
      {name}
    </span>
  );
}

export default function PressMarquee({ label = "As featured in", className = "" }) {
  return (
    <div className={`${className}`}>
      {label && (
        <div className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/50">
          {label}
        </div>
      )}
      <div className="mt-5 marquee-fade overflow-hidden">
        <div className="flex gap-12 sm:gap-16 w-max animate-marquee">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <LogoWord key={`${l.name}-${i}`} name={l.name} />
          ))}
        </div>
      </div>
    </div>
  );
}

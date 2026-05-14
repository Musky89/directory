import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import Logo from "./Logo.jsx";

const productLinks = [
  { to: "/search", label: "Find a Pro", desc: "Search 2,000+ verified pros" },
  { to: "/how-it-works", label: "How it works", desc: "Customer journey, end to end" },
  { to: "/trust", label: "Trust & Safety", desc: "How we verify every provider" },
  { to: "/quote", label: "Get a quote", desc: "Multi-pro quote in 60 seconds" },
];

const proLinks = [
  { to: "/for-pros", label: "List your business", desc: "Plans from R49/month" },
  { to: "/onboarding", label: "Provider onboarding", desc: "Set up in 4 quick steps" },
  { to: "/dashboard", label: "Provider dashboard", desc: "Leads, profile, analytics" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-xl border-b border-soft"
          : "bg-transparent"
      }`}
    >
      <div className="section flex h-16 lg:h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1 relative">
            <DropdownTrigger
              label="For homeowners"
              active={hovered === "product"}
              onEnter={() => setHovered("product")}
              onLeave={() => setHovered(null)}
              items={productLinks}
            />
            <DropdownTrigger
              label="For tradespeople"
              active={hovered === "pros"}
              onEnter={() => setHovered("pros")}
              onLeave={() => setHovered(null)}
              items={proLinks}
              accent="amber"
            />
            <NavLink
              to="/search"
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-medium transition ${
                  isActive
                    ? "text-charcoal bg-white border border-soft shadow-soft"
                    : "text-charcoal/70 hover:text-charcoal"
                }`
              }
            >
              Browse pros
            </NavLink>
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/onboarding"
            className="text-sm font-semibold text-charcoal/70 hover:text-charcoal transition"
          >
            List your business
          </Link>
          <Link to="/quote" className="btn-primary text-sm">
            Get a quote
            <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft bg-white text-charcoal"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-soft bg-cream max-h-[80vh] overflow-y-auto">
          <div className="section py-5 flex flex-col gap-5">
            <MobileGroup label="For homeowners" items={productLinks} onClick={closeMenu} />
            <MobileGroup label="For tradespeople" items={proLinks} onClick={closeMenu} accent="amber" />
            <div className="grid grid-cols-2 gap-3">
              <Link to="/onboarding" onClick={closeMenu} className="btn-ghost text-sm">
                For tradies
              </Link>
              <Link to="/quote" onClick={closeMenu} className="btn-primary text-sm">
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function DropdownTrigger({ label, items, active, onEnter, onLeave, accent = "trust" }) {
  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <button
        className={`px-3 py-2 rounded-full text-sm font-medium transition inline-flex items-center gap-1 ${
          active ? "text-charcoal bg-white border border-soft shadow-soft" : "text-charcoal/70 hover:text-charcoal"
        }`}
      >
        {label}
        <ChevronDown
          size={14}
          className={`transition-transform ${active ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`absolute left-0 top-full pt-2 ${
          active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        } transition-opacity duration-150`}
      >
        <div className="w-80 bg-white border border-soft rounded-2xl shadow-cardLg p-2 overflow-hidden">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-cream transition group"
            >
              <span
                className={`mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                  accent === "amber"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-mint text-trust-700"
                }`}
              >
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition" />
              </span>
              <div>
                <div className="text-sm font-semibold text-charcoal">{item.label}</div>
                <div className="text-[12px] text-charcoal/55">{item.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileGroup({ label, items, onClick, accent = "trust" }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/50 mb-2 px-1">
        {label}
      </div>
      <div className="flex flex-col gap-1">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            onClick={onClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl ${
                isActive ? "bg-white border border-soft" : "hover:bg-white"
              }`
            }
          >
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                accent === "amber" ? "bg-amber-50 text-amber-600" : "bg-mint text-trust-700"
              }`}
            >
              <ChevronRight size={14} />
            </span>
            <div>
              <div className="text-sm font-semibold">{it.label}</div>
              <div className="text-[11px] text-charcoal/55">{it.desc}</div>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

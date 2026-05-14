import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Search, ChevronRight } from "lucide-react";
import Logo from "./Logo.jsx";

const navLinks = [
  { to: "/search", label: "Find a Pro" },
  { to: "/for-pros", label: "List your Business" },
  { to: "/dashboard", label: "Dashboard" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-soft"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="section flex h-16 lg:h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-sm font-medium transition ${
                    isActive
                      ? "text-charcoal bg-white border border-soft shadow-soft"
                      : "text-charcoal/70 hover:text-charcoal hover:bg-white/60"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 hover:text-charcoal transition"
          >
            <Search size={16} />
            Quick search
          </Link>
          <Link to="/for-pros" className="btn-ghost text-sm">
            For tradespeople
          </Link>
          <Link to="/search" className="btn-primary text-sm">
            Find a Pro
            <ChevronRight size={16} />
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
        <div className="lg:hidden border-t border-soft bg-cream">
          <div className="section py-5 flex flex-col gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                    isActive
                      ? "bg-white border border-soft text-charcoal"
                      : "text-charcoal/80 hover:bg-white"
                  }`
                }
              >
                {l.label}
                <ChevronRight size={18} className="opacity-50" />
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link to="/for-pros" onClick={closeMenu} className="btn-ghost text-sm">
                For tradies
              </Link>
              <Link to="/search" onClick={closeMenu} className="btn-primary text-sm">
                Find a Pro
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

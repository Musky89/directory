import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, MapPin } from "lucide-react";
import Logo from "./Logo.jsx";
import { categories } from "../data/mockData.js";

const linkGroups = [
  {
    title: "For homeowners",
    links: [
      { to: "/search", label: "Find a Pro" },
      { to: "/search?cat=plumbers", label: "Emergency plumbing" },
      { to: "/search?cat=electricians", label: "Electricians near you" },
      { to: "/search?cat=handymen", label: "Trusted handymen" },
      { to: "/search?cat=aircon", label: "Aircon services" },
    ],
  },
  {
    title: "For tradespeople",
    links: [
      { to: "/for-pros", label: "List your business" },
      { to: "/for-pros#pricing", label: "Pricing" },
      { to: "/for-pros#faq", label: "FAQs" },
      { to: "/dashboard", label: "Provider dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "About FixLocal" },
      { to: "/", label: "How verification works" },
      { to: "/", label: "Trust & safety" },
      { to: "/", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-charcoal text-cream">
      <div className="section py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 text-cream/70 max-w-sm leading-relaxed">
              Find trusted local pros near you. Plumbers, electricians, handymen and repair
              specialists — verified, reviewed and ready on WhatsApp.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Facebook, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 hover:text-white hover:border-cream/40 transition"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm text-cream/60">
              <MapPin size={14} />
              Made in Durban, South Africa
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-10">
            {linkGroups.map((g) => (
              <div key={g.title}>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-amber/90">
                  {g.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-cream/80 hover:text-white transition"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/50">
            Browse by category
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/search?cat=${c.slug}`}
                className="text-xs px-3 py-1.5 rounded-full border border-cream/15 text-cream/80 hover:border-cream/40 hover:text-white transition"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-cream/50">
          <div>© {new Date().getFullYear()} FixLocal. All rights reserved.</div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="#" className="hover:text-cream">Privacy</a>
            <a href="#" className="hover:text-cream">Terms</a>
            <a href="#" className="hover:text-cream">Trust & safety</a>
            <a href="#" className="hover:text-cream">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

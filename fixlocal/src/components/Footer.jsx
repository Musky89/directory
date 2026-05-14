import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import Logo from "./Logo.jsx";
import { categories } from "../data/mockData.js";

const linkGroups = [
  {
    title: "For homeowners",
    links: [
      { to: "/search", label: "Find a Pro" },
      { to: "/how-it-works", label: "How it works" },
      { to: "/quote", label: "Get a free quote" },
      { to: "/trust", label: "Trust & Safety" },
      { to: "/search?cat=plumbers", label: "Emergency plumbing" },
      { to: "/search?cat=electricians", label: "Electricians near you" },
    ],
  },
  {
    title: "For tradespeople",
    links: [
      { to: "/for-pros", label: "List your business" },
      { to: "/onboarding", label: "Provider onboarding" },
      { to: "/for-pros#pricing", label: "Pricing & plans" },
      { to: "/for-pros#faq", label: "FAQs" },
      { to: "/dashboard", label: "Provider dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "About FixLocal" },
      { to: "/trust", label: "Verification process" },
      { to: "/", label: "Press" },
      { to: "/", label: "Careers" },
      { to: "/", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 lg:mt-32 bg-charcoal text-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-meshDark opacity-50 pointer-events-none" />
      <div className="absolute inset-0 dot-grid-light opacity-30 pointer-events-none" />
      <div className="section py-16 lg:py-20 relative">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 text-cream/70 max-w-sm leading-relaxed">
              South Africa's most trusted way to find a local pro. Verified plumbers,
              electricians, handymen and repair specialists — ready on WhatsApp.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold">
              <ShieldCheck size={14} className="text-trust-300" />
              <span>POPIA compliant · ID-verified providers</span>
            </div>
            <div className="mt-6 flex items-center gap-2.5">
              {[Instagram, Facebook, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 bg-white/5 text-cream/80 hover:text-white hover:border-cream/40 hover:bg-white/10 transition"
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
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber/90">
                  {g.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-cream/80 hover:text-white inline-flex items-center gap-1 transition group"
                      >
                        {l.label}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream/10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/50">
            Browse by category
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/search?cat=${c.slug}`}
                className="text-xs px-3 py-1.5 rounded-full border border-cream/15 bg-white/5 text-cream/80 hover:border-amber/40 hover:text-white hover:bg-white/10 transition"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-cream/50">
          <div>© {new Date().getFullYear()} FixLocal (Pty) Ltd. All rights reserved.</div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="#" className="hover:text-cream">Privacy</a>
            <a href="#" className="hover:text-cream">Terms</a>
            <a href="#" className="hover:text-cream">POPIA</a>
            <a href="#" className="hover:text-cream">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

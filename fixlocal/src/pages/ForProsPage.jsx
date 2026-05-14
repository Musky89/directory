import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  X,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Phone,
  Star,
  BadgeCheck,
  Wrench,
  Briefcase,
  Hammer,
  PaintRoller,
  Wallet,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import PricingCard from "../components/PricingCard.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import Stars from "../components/Stars.jsx";
import TrustBadge from "../components/TrustBadge.jsx";
import {
  pricingPlans,
  featureComparison,
  providerFaqs,
  providers,
} from "../data/mockData.js";

export default function ForProsPage() {
  return (
    <PageShell hero>
      <Hero />
      <SocialBand />
      <Benefits />
      <ExampleProfile />
      <Pricing />
      <Comparison />
      <Faqs />
      <FinalCta />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-12 lg:pb-20">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="section relative grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <span className="eyebrow">
            <Briefcase size={13} />
            For South African tradespeople & small businesses
          </span>
          <h1 className="mt-5 h-display">
            Get found by customers <span className="text-trust">in your area.</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-charcoal/70 max-w-2xl leading-relaxed">
            FixLocal puts your business in front of homeowners actively looking for what
            you do — no commission, no lead-bidding, no nonsense.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/for-pros#pricing" className="btn-primary">
              List your business
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn-ghost">
              See the dashboard
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal/70">
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-trust" />
              List for free, upgrade anytime
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-trust" />
              Customers chat to you directly
            </span>
            <span className="inline-flex items-center gap-2">
              <Check size={16} className="text-trust" />
              0% commission
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-to-br from-mint via-cream to-amber-50/60 rounded-[2rem] blur-2xl opacity-70" />
      <div className="relative bg-white border border-soft rounded-3xl p-5 shadow-cardHover">
        <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
          This month
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {[
            { v: "47", l: "Leads", c: "bg-mint text-trust-700" },
            { v: "312", l: "WhatsApp", c: "bg-amber-50 text-amber-600" },
            { v: "1.2k", l: "Profile views", c: "bg-charcoal text-cream" },
          ].map((s) => (
            <div
              key={s.l}
              className={`${s.c} rounded-xl p-3 text-center`}
            >
              <div className="font-display text-2xl font-extrabold">{s.v}</div>
              <div className="text-[10px] uppercase tracking-wider opacity-80">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-cream border border-soft p-4">
          <div className="text-[11px] uppercase tracking-wider text-charcoal/50 font-semibold">
            Latest leads
          </div>
          <div className="mt-2 divide-y divide-soft">
            {[
              { name: "Sarah M.", body: "Burst geyser, can you come now?", suburb: "Umhlanga", channel: "WA", time: "12m" },
              { name: "Pravesh N.", body: "Quote for solar geyser please.", suburb: "Durban North", channel: "Quote", time: "1h" },
              { name: "Lerato K.", body: "Leak under the kitchen sink.", suburb: "La Lucia", channel: "WA", time: "3h" },
            ].map((l, i) => (
              <div key={i} className="py-2.5 flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-trust/10 text-trust-700 inline-flex items-center justify-center text-[11px] font-bold">
                  {l.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold truncate">{l.name} · {l.suburb}</div>
                  <div className="text-[11px] text-charcoal/60 truncate">{l.body}</div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5">
                    {l.channel}
                  </span>
                  <div className="text-[10px] text-charcoal/50 mt-1">{l.time} ago</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-charcoal text-cream p-4 flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber text-charcoal">
            <TrendingUp size={16} />
          </span>
          <div className="text-xs">
            <div className="font-semibold text-amber">Upgrade tip</div>
            <div className="text-cream/70">3 customers searched “gate motors Phoenix” this week.</div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex absolute -left-6 -bottom-6 items-center gap-3 bg-white border border-soft rounded-2xl shadow-card p-4 animate-floaty">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mint text-trust-700">
          <MessageCircle size={16} />
        </span>
        <div className="text-xs">
          <div className="font-semibold">+1 new lead</div>
          <div className="text-charcoal/50">on WhatsApp · just now</div>
        </div>
      </div>
    </div>
  );
}

function SocialBand() {
  const icons = [Wrench, Hammer, PaintRoller, BadgeCheck, Star, ShieldCheck];
  const labels = [
    "Plumbers",
    "Electricians",
    "Handymen",
    "Painters",
    "Roofers",
    "Aircon techs",
    "Carpenters",
    "Gate motor pros",
  ];
  return (
    <section className="section mt-2">
      <div className="rounded-2xl border border-soft bg-white p-4 sm:p-5 flex flex-wrap items-center gap-x-8 gap-y-3 justify-center text-charcoal/60">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
          Used by
        </span>
        {labels.map((l, i) => {
          const Icon = icons[i % icons.length];
          return (
            <span key={l} className="inline-flex items-center gap-2 text-sm font-semibold">
              <Icon size={14} className="text-trust" />
              {l}
            </span>
          );
        })}
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    {
      icon: TrendingUp,
      title: "Show up where customers actually look",
      body:
        "Your profile shows up in suburb-specific search results. We rank verified, well-reviewed providers higher — not whoever pays most.",
    },
    {
      icon: MessageCircle,
      title: "Customers WhatsApp you directly",
      body:
        "Every profile has WhatsApp + call buttons. No lead-bidding, no middleman, no rotating off to the next provider.",
    },
    {
      icon: ShieldCheck,
      title: "Look as credible as you actually are",
      body:
        "Verified badge, real reviews, photo gallery, trade certificates — the things small businesses struggle to show on Facebook.",
    },
    {
      icon: Wallet,
      title: "Predictable pricing, 0% commission",
      body:
        "From R49/month. We never take a cut of the job. You quote, invoice and get paid exactly as you do now.",
    },
  ];

  return (
    <section className="section mt-20 lg:mt-28">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <Sparkles size={13} />
          Why list with FixLocal
        </span>
        <h2 className="mt-4 h-section">More of the right jobs. Less running after them.</h2>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((it) => (
          <div key={it.title} className="card p-6 flex flex-col">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700">
              <it.icon size={20} strokeWidth={2.2} />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug">
              {it.title}
            </h3>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExampleProfile() {
  const p = providers[0];
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <span className="eyebrow">
            <BadgeCheck size={13} />
            What your profile looks like
          </span>
          <h2 className="mt-4 h-section">A profile that makes small businesses look big.</h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            Every FixLocal profile gives customers the info they actually want: who you
            are, what you do, where you work, what people say about you, and one tap to
            WhatsApp.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Branded header with your category & area",
              "Verified badge after ID + trade check",
              "Photo gallery — show off real work",
              "Reviews from real customers",
              "WhatsApp + Call buttons on every screen",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-trust text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Link to={`/provider/${p.id}`} className="btn-ghost text-sm">
              See a live example profile
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card overflow-hidden">
            <div className="h-32 sm:h-40">
              <ProviderCover provider={p} className="rounded-none" />
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <TrustBadge variant="verified" />
                <TrustBadge variant="emergency" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{p.name}</h3>
              <div className="text-sm text-charcoal/60 mt-1">{p.category} · {p.area}</div>
              <div className="mt-3 flex items-center gap-2">
                <Stars rating={p.rating} />
                <span className="text-sm font-semibold">{p.rating.toFixed(1)}</span>
                <span className="text-[12px] text-charcoal/50">({p.reviewCount} reviews)</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-cream border border-soft py-3">
                  <div className="font-display text-base font-bold">{p.responseTime.replace("Replies in ~", "")}</div>
                  <div className="text-[10px] uppercase tracking-wider text-charcoal/50">Response</div>
                </div>
                <div className="rounded-xl bg-cream border border-soft py-3">
                  <div className="font-display text-base font-bold">{p.yearsActive}y</div>
                  <div className="text-[10px] uppercase tracking-wider text-charcoal/50">Active</div>
                </div>
                <div className="rounded-xl bg-cream border border-soft py-3">
                  <div className="font-display text-base font-bold">{p.areasServed.length}</div>
                  <div className="text-[10px] uppercase tracking-wider text-charcoal/50">Suburbs</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => <span key={t} className="chip-mint">{t}</span>)}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button className="btn-whatsapp text-sm"><MessageCircle size={14} /> WhatsApp</button>
                <button className="btn-ghost text-sm"><Phone size={14} /> Call</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section mt-20 lg:mt-28 scroll-mt-32">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <Wallet size={13} />
          Pricing
        </span>
        <h2 className="mt-4 h-section">Affordable plans. No commission. Cancel anytime.</h2>
        <p className="mt-3 text-charcoal/70">
          Start free. Upgrade when you're ready to take more work. Every plan keeps your
          reviews and contact details — we never hide them behind a paywall.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {pricingPlans.map((p) => (
          <PricingCard key={p.name} plan={p} />
        ))}
      </div>

      <div className="mt-5 text-center text-xs text-charcoal/50">
        Prices in ZAR, billed monthly. VAT inclusive. No setup fees.
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <Check size={13} />
          Compare every feature
        </span>
        <h2 className="mt-4 h-section">All the detail, in one table.</h2>
      </div>

      <div className="mt-8 card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-cream border-b border-soft">
              <tr>
                <th className="text-left p-4 font-semibold text-charcoal/60 text-xs uppercase tracking-wider w-1/3">
                  Feature
                </th>
                {pricingPlans.map((p) => (
                  <th
                    key={p.name}
                    className={`text-center p-4 font-display font-bold ${
                      p.highlight ? "text-trust-700" : "text-charcoal"
                    }`}
                  >
                    <div>{p.name}</div>
                    <div className="text-[11px] font-medium text-charcoal/50 mt-1">
                      {p.price === "R0" ? "Free" : `${p.price}/mo`}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureComparison.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-soft ${i % 2 === 0 ? "bg-white" : "bg-cream/40"}`}
                >
                  <td className="p-4 font-medium">{row.feature}</td>
                  {["free", "starter", "pro", "featured"].map((k, idx) => {
                    const v = row[k];
                    return (
                      <td
                        key={k}
                        className={`p-4 text-center ${
                          pricingPlans[idx]?.highlight ? "bg-mint/30" : ""
                        }`}
                      >
                        {v === true ? (
                          <Check className="inline text-trust" size={16} strokeWidth={3} />
                        ) : v === false ? (
                          <X className="inline text-charcoal/30" size={16} />
                        ) : (
                          <span className="font-semibold">{v}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section mt-20 lg:mt-28 scroll-mt-32">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <span className="eyebrow">
            <Star size={13} />
            Common questions
          </span>
          <h2 className="mt-4 h-section">No fine print. Just clear answers.</h2>
          <p className="mt-3 text-charcoal/70">
            Still unsure? WhatsApp our team on{" "}
            <span className="font-semibold">+27 31 555 0100</span> — real humans, Durban-based.
          </p>
        </div>
        <div className="lg:col-span-8">
          <div className="card divide-y divide-soft">
            {providerFaqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="px-5">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full text-left py-5 flex items-center justify-between gap-3"
                  >
                    <span className="font-display text-base sm:text-lg font-bold">{f.q}</span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft transition ${
                        isOpen ? "bg-trust text-white border-trust" : "bg-white text-charcoal/60"
                      }`}
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-charcoal/70 leading-relaxed -mt-1">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="relative overflow-hidden rounded-3xl bg-trust text-white p-8 lg:p-14">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber/30 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-50 bg-white/10 border border-white/20 rounded-full px-3 py-1">
              <Sparkles size={13} />
              Ready when you are
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Create your profile in 15 minutes.
            </h2>
            <p className="mt-3 text-white/85 leading-relaxed max-w-xl">
              Add your services, areas, photos and WhatsApp number. We'll verify you and
              start showing your profile to homeowners in your area within 24 hours.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-2 w-full">
            <Link to="/dashboard" className="btn-amber w-full justify-center">
              Create my profile
              <ArrowRight size={16} />
            </Link>
            <a href="#pricing" className="btn-ghost w-full justify-center bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white">
              See pricing again
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

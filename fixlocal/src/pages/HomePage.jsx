import { Link } from "react-router-dom";
import {
  ShieldCheck,
  BadgeCheck,
  MessageCircle,
  Star,
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  Clock,
  TrendingUp,
  ChevronRight,
  CircleCheck,
  Zap,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ProviderCard from "../components/ProviderCard.jsx";
import ReviewCard from "../components/ReviewCard.jsx";
import Stars from "../components/Stars.jsx";
import TrustBadge from "../components/TrustBadge.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import {
  categories,
  providers,
  featuredReviewsHomepage,
  seoSuburbCategoryLinks,
} from "../data/mockData.js";

export default function HomePage() {
  const featured = providers.filter((p) => p.featured).slice(0, 3);

  return (
    <PageShell hero>
      <Hero />

      <PopularCategories />

      <TrustValueProps />

      <HowItWorks />

      <FeaturedProviders featured={featured} />

      <CustomerBenefits />

      <SocialProof />

      <ProviderMonetisationCta />

      <SeoSuburbLinks />
    </PageShell>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-12 lg:pb-20">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="section relative grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <span className="eyebrow">
            <Sparkles size={13} />
            Trusted by 12,000+ South African homeowners
          </span>
          <h1 className="mt-5 h-display">
            Find <span className="text-trust">trusted local pros</span> near you.
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-charcoal/70 max-w-2xl leading-relaxed">
            Plumbers, electricians, handymen, carpenters, painters and repair specialists
            — verified, reviewed and ready on WhatsApp.
          </p>

          <div className="mt-8">
            <SearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal/60">
            <span className="inline-flex items-center gap-2">
              <CircleCheck size={16} className="text-trust" />
              ID & address verified
            </span>
            <span className="inline-flex items-center gap-2">
              <CircleCheck size={16} className="text-trust" />
              Real customer reviews
            </span>
            <span className="inline-flex items-center gap-2">
              <CircleCheck size={16} className="text-trust" />
              WhatsApp in one tap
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
  const p = providers[0];
  return (
    <div className="relative">
      {/* Background blob */}
      <div className="absolute -inset-6 bg-gradient-to-br from-mint via-cream to-amber-50/60 rounded-[2rem] blur-2xl opacity-70" />

      {/* Phone-like card */}
      <div className="relative bg-white rounded-3xl border border-soft shadow-cardHover p-4 sm:p-5">
        {/* Mini map */}
        <div className="relative h-52 sm:h-56 rounded-2xl overflow-hidden border border-soft bg-mint/40">
          <div className="absolute inset-0" style={{
            backgroundImage:
              "linear-gradient(115deg, rgba(18,124,86,0.12) 0%, rgba(255,255,255,0) 60%), repeating-linear-gradient(0deg, rgba(17,24,39,0.04) 0 1px, transparent 1px 22px), repeating-linear-gradient(90deg, rgba(17,24,39,0.04) 0 1px, transparent 1px 22px)",
          }} />
          {/* Fake roads */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 240" fill="none" aria-hidden="true">
            <path d="M0 160 C 80 120, 160 200, 260 140 S 400 90, 420 110" stroke="#127C56" strokeOpacity="0.25" strokeWidth="6" />
            <path d="M40 0 C 70 80, 120 120, 180 240" stroke="#111827" strokeOpacity="0.10" strokeWidth="4" />
            <path d="M280 0 C 240 80, 320 140, 320 240" stroke="#111827" strokeOpacity="0.10" strokeWidth="4" />
          </svg>

          {/* Pins */}
          {[
            { x: "22%", y: "38%", color: "#127C56", label: "4.9" },
            { x: "55%", y: "30%", color: "#F6A623", label: "★" },
            { x: "70%", y: "62%", color: "#127C56", label: "4.8" },
            { x: "38%", y: "70%", color: "#111827", label: "4.7" },
          ].map((pin, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-full"
              style={{ left: pin.x, top: pin.y }}
            >
              <div
                className="px-2 py-1 rounded-full text-[10px] font-bold text-white shadow-soft flex items-center gap-1"
                style={{ background: pin.color }}
              >
                <Star size={10} fill="currentColor" strokeWidth={0} />
                {pin.label}
              </div>
              <div
                className="w-2 h-2 rounded-full mx-auto mt-0.5"
                style={{ background: pin.color }}
              />
            </div>
          ))}

          {/* Search chip */}
          <div className="absolute top-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl border border-soft shadow-soft px-3 py-2 flex items-center gap-2">
            <Search size={14} className="text-charcoal/50" />
            <span className="text-xs font-medium text-charcoal">Plumbers near Durban North</span>
            <span className="ml-auto text-[10px] text-trust-700 font-semibold">42 found</span>
          </div>
        </div>

        {/* Provider mini card */}
        <div className="mt-3 rounded-2xl border border-soft p-3 flex items-center gap-3">
          <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden">
            <ProviderCover provider={p} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <div className="text-sm font-semibold truncate">{p.name}</div>
              <BadgeCheck size={14} className="text-trust shrink-0" />
            </div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <Stars rating={p.rating} size={11} />
              <span className="text-[11px] text-charcoal/60">
                {p.rating} · {p.reviewCount} reviews
              </span>
            </div>
            <div className="mt-1 text-[11px] text-charcoal/50 inline-flex items-center gap-1">
              <Clock size={11} /> {p.responseTime}
            </div>
          </div>
          <button className="btn-whatsapp text-xs shrink-0">
            <MessageCircle size={14} />
            Chat
          </button>
        </div>
      </div>

      {/* Floating cards */}
      <div className="hidden sm:block absolute -left-6 -bottom-6 bg-white rounded-2xl border border-soft shadow-card p-4 w-64 animate-floaty">
        <div className="flex items-center gap-2 text-xs font-semibold text-trust-700">
          <ShieldCheck size={14} />
          Verified provider
        </div>
        <div className="mt-2 text-sm font-semibold">PIRB #PL-04428</div>
        <div className="text-[11px] text-charcoal/50">ID, address & trade verified</div>
      </div>

      <div className="hidden sm:block absolute -right-4 top-6 bg-white rounded-2xl border border-soft shadow-card p-3 w-52">
        <div className="text-[11px] text-charcoal/50">New review</div>
        <div className="mt-1 flex items-center gap-1.5">
          <Stars rating={5} size={11} />
          <span className="text-[11px] font-semibold">just now</span>
        </div>
        <p className="mt-1.5 text-xs text-charcoal/80 leading-snug">
          “Here in 40 min on a Saturday night. Lifesaver.”
        </p>
      </div>
    </div>
  );
}

/* ---------------- Popular categories ---------------- */

function PopularCategories() {
  return (
    <section className="section mt-2 lg:mt-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/50">
            Popular right now
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
            Browse by service
          </h2>
        </div>
        <Link
          to="/search"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-trust-700 hover:text-trust"
        >
          See all categories <ChevronRight size={16} />
        </Link>
      </div>

      {/* Horizontal scroll strip on mobile, grid on desktop */}
      <div className="mt-6 -mx-5 sm:mx-0 px-5 sm:px-0 overflow-x-auto sm:overflow-visible">
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 min-w-max sm:min-w-0 pb-1">
          {categories.slice(0, 10).map((c) => (
            <div key={c.slug} className="w-56 sm:w-auto shrink-0">
              <CategoryCard category={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust / value props ---------------- */

function TrustValueProps() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Properly verified",
      body:
        "We check ID, business address and trade qualifications — PIRB, Wireman's Licence, SAQCC — before any badge goes on a profile.",
    },
    {
      icon: Star,
      title: "Real reviews, real people",
      body:
        "Every review is tied to a real customer enquiry. We don't pay for reviews and we don't let pros buy them.",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp-first contact",
      body:
        "Tap once and you're chatting with the actual pro on WhatsApp. No middleman, no call-centre, no waiting.",
    },
    {
      icon: TrendingUp,
      title: "Built for South Africa",
      body:
        "Made in Durban, for KZN, Gauteng and the Cape. Suburb-specific search, local language, real local pros.",
    },
  ];
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <span className="eyebrow">
            <ShieldCheck size={13} />
            Why FixLocal
          </span>
          <h2 className="mt-4 h-section">
            Built on trust. Designed for the way you actually book a tradesman.
          </h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            We don't sell leads to whoever pays most. We help homeowners find the right
            person quickly — and we make small businesses look as credible as they are.
          </p>
        </div>
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4 lg:gap-5">
          {items.map((it) => (
            <div key={it.title} className="card p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700">
                <it.icon size={20} strokeWidth={2.2} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
              <p className="mt-1.5 text-sm text-charcoal/70 leading-relaxed">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      icon: Search,
      title: "Search by service & suburb",
      body: "Tell us what's broken and where you are. We'll show you the best-rated pros in your area.",
    },
    {
      n: "02",
      icon: BadgeCheck,
      title: "Compare verified pros",
      body: "Real reviews, response times, services and pricing — all in one clean profile, no scrolling forever.",
    },
    {
      n: "03",
      icon: MessageCircle,
      title: "Message on WhatsApp",
      body: "Tap WhatsApp or Call and you're talking to the pro directly. No middleman, no lead-spam.",
    },
  ];

  return (
    <section className="section mt-20 lg:mt-28">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <Zap size={13} />
          How it works
        </span>
        <h2 className="mt-4 h-section">Find someone you can trust, in under a minute.</h2>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className="relative card p-7 lg:p-8 overflow-hidden"
          >
            <div className="absolute -top-4 -right-4 font-display text-[5rem] leading-none font-extrabold text-mint select-none">
              {s.n}
            </div>
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal text-amber">
              <s.icon size={22} strokeWidth={2.2} />
            </span>
            <h3 className="relative mt-5 font-display text-xl font-bold">{s.title}</h3>
            <p className="relative mt-2 text-sm text-charcoal/70 leading-relaxed">
              {s.body}
            </p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-3 z-10">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white border border-soft shadow-soft">
                  <ArrowRight size={14} className="text-charcoal/50" />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Featured providers ---------------- */

function FeaturedProviders({ featured }) {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">
            <Sparkles size={13} />
            Top rated this month
          </span>
          <h2 className="mt-4 h-section">Featured pros people keep recommending</h2>
        </div>
        <Link to="/search" className="btn-ghost text-sm">
          See all pros
          <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {featured.map((p) => (
          <ProviderCard key={p.id} provider={p} layout="grid" />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Customer benefits ---------------- */

function CustomerBenefits() {
  const points = [
    { title: "No callout-and-vanish", body: "We track response times and replies. Pros who ghost lose ranking. Quick." },
    { title: "Quotes before you commit", body: "Use the WhatsApp link to get rough pricing before anyone visits your home." },
    { title: "See actual work", body: "Browse photo galleries of real jobs — not generic stock photography." },
    { title: "Profile, not classifieds", body: "Every pro has a proper profile with services, areas, reviews and trust details." },
  ];
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="card p-8 lg:p-12 overflow-hidden relative">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-mint blur-3xl opacity-50" />
        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <Star size={13} />
              For homeowners
            </span>
            <h2 className="mt-4 h-section">
              Stop guessing who to phone. Start booking who to trust.
            </h2>
            <p className="mt-4 text-charcoal/70 leading-relaxed">
              FixLocal exists because finding a decent plumber on a Sunday shouldn't feel
              like a gamble. We profile, verify and rank pros so you can pick with
              confidence — in under a minute.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/search" className="btn-primary text-sm">
                Find a pro
                <ArrowRight size={16} />
              </Link>
              <Link to="/search?cat=plumbers" className="btn-ghost text-sm">
                Try “emergency plumber”
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {points.map((p) => (
              <div key={p.title} className="rounded-2xl bg-cream border border-soft p-5">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-trust text-white">
                    <Check />
                  </span>
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <p className="text-sm text-charcoal/70 mt-1 leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------- Social proof ---------------- */

function SocialProof() {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <Star size={13} />
          Real customers, real jobs
        </span>
        <h2 className="mt-4 h-section">People who'd actually recommend us at a braai.</h2>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-5 lg:gap-6">
        {featuredReviewsHomepage.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Provider monetisation CTA ---------------- */

function ProviderMonetisationCta() {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="relative overflow-hidden rounded-3xl bg-charcoal text-cream p-8 lg:p-14">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-trust/30 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-60 w-60 rounded-full bg-amber/20 blur-3xl" />
        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber bg-amber/10 border border-amber/20 rounded-full px-3 py-1">
              <TrendingUp size={13} />
              For tradespeople
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Run a small business?{" "}
              <span className="text-amber">Let FixLocal bring you the work.</span>
            </h2>
            <p className="mt-4 text-cream/75 leading-relaxed max-w-xl">
              List for free. Get found by neighbours actually looking for what you do.
              Upgrade when the leads start flowing — from R49/month.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/for-pros" className="btn-amber">
                List your business
                <ArrowRight size={16} />
              </Link>
              <Link to="/for-pros#pricing" className="btn-ghost text-sm border-cream/20 bg-transparent text-cream hover:bg-cream/10 hover:text-white">
                See pricing
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["12k+", "Homeowners"],
                ["R49", "From / month"],
                ["0%", "Commission"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-extrabold">{v}</div>
                  <div className="text-[11px] uppercase tracking-wider text-cream/60">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-2xl p-5 text-charcoal shadow-cardHover">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl overflow-hidden">
                  <ProviderCover provider={providers[1]} />
                </div>
                <div>
                  <div className="font-semibold">{providers[1].name}</div>
                  <div className="text-[11px] text-charcoal/50">{providers[1].area} · {providers[1].category}</div>
                </div>
                <TrustBadge variant="verified" className="ml-auto" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { v: "47", l: "Leads / mo" },
                  { v: "312", l: "WA clicks" },
                  { v: "4.9", l: "Rating" },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-cream border border-soft py-3">
                    <div className="font-display text-lg font-bold">{s.v}</div>
                    <div className="text-[10px] uppercase tracking-wider text-charcoal/50">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-mint border border-trust/15 p-3 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-trust text-white">
                  <MessageCircle size={16} />
                </span>
                <div className="text-xs text-charcoal/80 leading-snug">
                  <div className="font-semibold text-charcoal">New WhatsApp lead</div>
                  Sarah from Umhlanga — “Burst geyser, can you come now?”
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SEO suburb/category links ---------------- */

function SeoSuburbLinks() {
  return (
    <section className="section mt-20 lg:mt-28">
      <div className="max-w-3xl">
        <span className="eyebrow">
          <MapPin size={13} />
          Find local pros
        </span>
        <h2 className="mt-4 h-section">Trusted services across South Africa</h2>
        <p className="mt-3 text-charcoal/70">
          Browse popular services by neighbourhood. New suburbs added every week.
        </p>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {seoSuburbCategoryLinks.map((item) => (
          <Link
            key={`${item.suburb}-${item.category}`}
            to={`/search?cat=${item.category.toLowerCase().replace(/ /g, "-")}&loc=${encodeURIComponent(item.suburb)}`}
            className="group flex items-center justify-between gap-3 rounded-xl border border-soft bg-white px-4 py-3 hover:border-trust/30 hover:bg-mint/40 transition"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">
                {item.category} in {item.suburb}
              </div>
              <div className="text-[11px] text-charcoal/50">Verified · top rated</div>
            </div>
            <ChevronRight
              size={16}
              className="text-charcoal/40 group-hover:text-trust-700 group-hover:translate-x-0.5 transition"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

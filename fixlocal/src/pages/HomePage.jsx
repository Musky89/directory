import { useState } from "react";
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
  TrendingUp,
  ChevronRight,
  Zap,
  CircleCheck,
  Quote,
  PlayCircle,
  Phone,
  CheckCircle2,
  Layers,
  Camera,
  FileCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ProviderCard from "../components/ProviderCard.jsx";
import ReviewCard from "../components/ReviewCard.jsx";
import Stars from "../components/Stars.jsx";
import TrustBadge from "../components/TrustBadge.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";
import RotatingWord from "../components/RotatingWord.jsx";
import Counter from "../components/Counter.jsx";
import PressMarquee from "../components/PressMarquee.jsx";
import CoverageMap from "../components/CoverageMap.jsx";
import Avatar from "../components/Avatar.jsx";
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
      <StatsBar />
      <PressBand />
      <ProblemSection />
      <ProductInAction />
      <PopularCategories />
      <TrustVerification />
      <FeaturedProviders featured={featured} />
      <CustomerBenefits />
      <ReviewsWall />
      <CoverageSection />
      <ProviderMonetisationCta />
      <FaqHomeowner />
      <SeoSuburbLinks />
      <FinalCta />
    </PageShell>
  );
}

/* ===================== HERO ===================== */

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg grain -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-12 lg:pb-24">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      {/* Floating ambient blobs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-mint/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-amber-50/80 blur-3xl pointer-events-none" />

      <div className="section relative grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <span className="eyebrow reveal">
            <Sparkles size={13} />
            South Africa's most trusted services directory
          </span>
          <h1 className="mt-6 font-display text-display-xl text-charcoal reveal" data-delay="100">
            Find someone you
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 text-gradient">actually trust</span>
              <span className="absolute left-0 right-0 bottom-1 h-3 bg-amber/35 -z-0" />
            </span>
            <br />
            for{" "}
            <RotatingWord
              words={["plumbing.", "electrical.", "the geyser.", "the leak.", "the gate."]}
              className="text-charcoal"
            />
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-charcoal/70 max-w-xl leading-relaxed reveal" data-delay="200">
            Verified local pros, real customer reviews and one-tap WhatsApp contact. From
            burst geysers to gate motors — find the right person in under a minute.
          </p>

          <div className="mt-8 reveal" data-delay="300">
            <SearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal/60 reveal" data-delay="400">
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
              0% commission
            </span>
          </div>

          {/* Inline social proof row */}
          <div className="mt-10 flex items-center gap-5 reveal" data-delay="400">
            <div className="flex -space-x-2">
              {["Sarah M", "Pravesh N", "Lerato K", "Andiswa B", "Mark D"].map((n) => (
                <Avatar key={n} name={n} size={36} className="ring-2 ring-cream" />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1">
                <Stars rating={5} />
                <span className="font-semibold text-charcoal">4.9</span>
                <span className="text-charcoal/50">from 8,400+ reviews</span>
              </div>
              <div className="text-[12px] text-charcoal/60">
                Loved by homeowners across KZN, GP & WC
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative">
            <PhoneMockup screen="chat" provider={providers[0]} />
            {/* Floating "verified" chip */}
            <div className="hidden sm:flex absolute -left-4 lg:-left-12 top-16 items-center gap-2.5 bg-white rounded-2xl border border-soft shadow-cardLg p-3 pr-4 animate-floaty">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-trust text-white">
                <ShieldCheck size={16} />
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-trust-700 font-bold">
                  Verified
                </div>
                <div className="text-xs font-semibold">PIRB #PL-04428</div>
              </div>
            </div>
            {/* Floating "new review" card */}
            <div
              className="hidden sm:block absolute -right-2 lg:-right-12 top-1/3 bg-white rounded-2xl border border-soft shadow-cardLg p-3 w-56 animate-floatySlow"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="flex items-center gap-1.5">
                <Stars rating={5} size={12} />
                <span className="text-[11px] font-bold">New 5★</span>
              </div>
              <p className="mt-1.5 text-xs text-charcoal/85 leading-snug">
                "Here in 40 min on a Saturday night. Lifesaver." — Sarah, Umhlanga
              </p>
            </div>
            {/* Floating "leads today" card */}
            <div
              className="hidden lg:flex absolute -bottom-6 -left-10 items-center gap-2.5 bg-charcoal text-cream rounded-2xl shadow-cardLg p-3 pr-4 animate-floaty"
              style={{ animationDelay: "0.7s" }}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber text-charcoal">
                <TrendingUp size={16} />
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-amber font-bold">
                  Leads today
                </div>
                <div className="text-sm font-bold">+1,284 connections made</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== STATS BAR ===================== */

function StatsBar() {
  const stats = [
    { v: 2480, suffix: "+", label: "Verified pros" },
    { v: 12400, suffix: "+", label: "Homeowners helped" },
    { v: 47.2, suffix: "M", prefix: "R", decimals: 1, label: "In jobs facilitated" },
    { v: 4.9, decimals: 1, label: "Average rating" },
  ];
  return (
    <section className="section -mt-2">
      <div className="relative rounded-3xl bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 bg-meshDark opacity-60" />
        <div className="absolute inset-0 dot-grid-light opacity-20" />
        <div className="relative grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-cream/10">
          {stats.map((s) => (
            <div key={s.label} className="p-6 lg:p-8 text-center">
              <div className="font-display text-3xl lg:text-5xl font-extrabold tracking-tight">
                <Counter
                  to={s.v}
                  prefix={s.prefix || ""}
                  suffix={s.suffix || ""}
                  decimals={s.decimals || 0}
                />
              </div>
              <div className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-cream/60 font-semibold">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== PRESS BAND ===================== */

function PressBand() {
  return (
    <section className="section mt-16 reveal">
      <PressMarquee />
    </section>
  );
}

/* ===================== PROBLEM SECTION ===================== */

function ProblemSection() {
  const pains = [
    {
      stat: "73%",
      label: "of homeowners don't know who to call",
      body: "When something breaks, most people ask a WhatsApp group, Facebook, or the same uncle they've always called. Hit or miss.",
    },
    {
      stat: "R1.2bn",
      label: "lost yearly to dodgy contractors",
      body: "No-shows, half-finished jobs, callouts that triple in price on arrival. The trades industry has a trust problem.",
    },
    {
      stat: "1 in 4",
      label: "small trades businesses can't find leads",
      body: "Word-of-mouth dries up. Facebook ads don't work. Lead-bidding sites take a cut and send the same lead to 5 competitors.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <Zap size={13} />
            The trades problem
          </span>
          <h2 className="mt-5 h-section reveal" data-delay="100">
            Finding a good tradesman shouldn't feel like a{" "}
            <span className="italic font-serif text-trust-700">gamble.</span>
          </h2>
          <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            South Africa has 200,000+ skilled tradespeople. The problem isn't supply —
            it's trust, discovery and friction. FixLocal solves all three.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 reveal" data-delay="300">
            <Link to="/how-it-works" className="btn-primary text-sm">
              See how it works
              <ArrowRight size={14} />
            </Link>
            <Link to="/trust" className="btn-ghost text-sm">
              Our verification process
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
          {pains.map((p, i) => (
            <div key={p.label} className="card p-6 reveal" data-delay={(i + 1) * 100}>
              <div className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight text-charcoal">
                {p.stat}
              </div>
              <div className="mt-2 text-sm font-semibold text-charcoal/80">{p.label}</div>
              <div className="mt-2 text-xs text-charcoal/55 leading-relaxed">{p.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== PRODUCT IN ACTION (TABBED DEMO) ===================== */

function ProductInAction() {
  const [tab, setTab] = useState(0);
  const tabs = [
    {
      key: "find",
      label: "1. Find",
      title: "Search by service & suburb",
      body: "Tell FixLocal what's broken and where you are. We surface the right pros — sorted by trust, not by who paid us most.",
      bullets: [
        "Suburb-level results, not generic city lists",
        "Filter by verified, emergency, rating, response time",
        "Map and list view side-by-side",
      ],
      screen: "results",
      icon: Search,
    },
    {
      key: "compare",
      label: "2. Compare",
      title: "Real profiles, real proof",
      body: "Verification, response time, recent jobs, real reviews. Everything you need to choose with confidence — no scrolling forever.",
      bullets: [
        "ID, address and trade certification verified",
        "Photo gallery of actual jobs",
        "Reviews tied to real WhatsApp enquiries",
      ],
      screen: "profile",
      icon: BadgeCheck,
    },
    {
      key: "chat",
      label: "3. Chat",
      title: "WhatsApp the pro in one tap",
      body: "No middlemen, no waiting on a call centre. You're chatting with the actual tradesman within seconds. Quote, book, done.",
      bullets: [
        "Pre-filled WhatsApp message — no awkward intro",
        "Smart-quote cards inline in chat",
        "Optional escrowed deposits coming soon",
      ],
      screen: "chat",
      icon: MessageCircle,
    },
  ];
  const active = tabs[tab];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <PlayCircle size={13} />
          The product, in 60 seconds
        </span>
        <h2 className="mt-5 h-section">From "uh oh" to "they're on their way" — in 3 taps.</h2>
        <p className="mt-4 text-charcoal/70 leading-relaxed max-w-2xl">
          FixLocal isn't a directory you scroll. It's a focused workflow that gets you to
          a trusted pro, fast.
        </p>
      </div>

      <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="inline-flex p-1.5 bg-white border border-soft rounded-full shadow-soft reveal">
            {tabs.map((t, i) => (
              <button
                key={t.key}
                onClick={() => setTab(i)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition ${
                  i === tab
                    ? "bg-charcoal text-white shadow-soft"
                    : "text-charcoal/65 hover:text-charcoal"
                }`}
              >
                <t.icon size={14} />
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-7">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {active.title}
            </h3>
            <p className="mt-3 text-charcoal/70 leading-relaxed max-w-xl">{active.body}</p>
            <ul className="mt-5 space-y-2.5">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-trust text-white">
                    <CheckCircle2 size={12} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/search" className="btn-primary text-sm">
                Try it now
                <ArrowRight size={14} />
              </Link>
              <Link to="/how-it-works" className="btn-ghost text-sm">
                See full journey
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center reveal" data-delay="200">
          <div className="relative">
            <PhoneMockup
              key={active.screen}
              screen={active.screen}
              provider={providers[0]}
              scale={0.85}
              className="animate-fadeIn"
            />
            <div className="absolute -inset-10 bg-mesh opacity-50 -z-10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== POPULAR CATEGORIES ===================== */

function PopularCategories() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="flex items-end justify-between gap-4 flex-wrap reveal">
        <div>
          <span className="eyebrow">
            <Layers size={13} />
            Every trade you need
          </span>
          <h2 className="mt-4 h-section">Browse by service</h2>
          <p className="mt-3 text-charcoal/70 max-w-xl">
            From the regular suspects to the niche specialists. Tap any category to see
            verified pros in your area.
          </p>
        </div>
        <Link
          to="/search"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-trust-700 hover:text-trust"
        >
          See all categories <ChevronRight size={16} />
        </Link>
      </div>

      <div className="mt-8 -mx-5 sm:mx-0 px-5 sm:px-0 overflow-x-auto sm:overflow-visible">
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 min-w-max sm:min-w-0 pb-2">
          {categories.map((c, i) => (
            <div
              key={c.slug}
              className="w-60 sm:w-auto shrink-0 reveal"
              data-delay={(i % 5) * 100}
            >
              <CategoryCard category={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== TRUST / VERIFICATION ===================== */

function TrustVerification() {
  const steps = [
    {
      icon: FileCheck,
      title: "ID + business check",
      body: "Every pro provides government-issued ID and business registration where applicable. Verified against home affairs and CIPC.",
    },
    {
      icon: Camera,
      title: "Address & site visit",
      body: "Physical address verified. Featured pros get a FixLocal site visit and team photos before they're listed.",
    },
    {
      icon: ShieldCheck,
      title: "Trade certification",
      body: "PIRB for plumbers, Wireman's Licence for electricians, SAQCC for gas, MBSA for builders. Real credentials, on every profile.",
    },
    {
      icon: Star,
      title: "Real review system",
      body: "Reviews can only be left by people who actually messaged the pro through FixLocal. No bought reviews. Ever.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative rounded-3xl bg-cream-200/70 border border-soft p-8 lg:p-12 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full bg-trust/10 blur-3xl" />

        <div className="relative grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="eyebrow reveal">
              <ShieldCheck size={13} />
              Trust, built in
            </span>
            <h2 className="mt-5 h-section reveal" data-delay="100">
              Every pro is verified before they get a single lead.
            </h2>
            <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
              FixLocal verification isn't a tick-box. It's a four-stage process that keeps
              the dodgy operators out and rewards the businesses doing it right.
            </p>
            <div className="mt-7 reveal" data-delay="300">
              <Link to="/trust" className="btn-dark text-sm">
                See the full process
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Trust seal */}
            <div className="mt-8 reveal" data-delay="300">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-soft p-3 pr-5 shadow-card">
                <div className="h-12 w-12 rounded-xl bg-trust text-white flex items-center justify-center">
                  <BadgeCheck size={22} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-trust-700 font-bold">
                    FixLocal Verified
                  </div>
                  <div className="text-sm text-charcoal/70">
                    Look for this seal on every profile.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {steps.map((s, i) => (
              <div key={s.title} className="card p-6 reveal" data-delay={(i + 1) * 100}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700">
                    <s.icon size={20} strokeWidth={2.2} />
                  </span>
                  <div className="text-xs font-bold uppercase tracking-wider text-charcoal/40">
                    Step 0{i + 1}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== FEATURED PROVIDERS ===================== */

function FeaturedProviders({ featured }) {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4 reveal">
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
        {featured.map((p, i) => (
          <div key={p.id} className="reveal" data-delay={i * 100}>
            <ProviderCard provider={p} layout="grid" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===================== CUSTOMER BENEFITS ===================== */

function CustomerBenefits() {
  const points = [
    {
      title: "No callout-and-vanish",
      body: "We track response times and replies. Pros who ghost lose ranking. Reliable is rewarded.",
    },
    {
      title: "Quotes before you commit",
      body: "Use the WhatsApp link to get rough pricing before anyone visits your home.",
    },
    {
      title: "See actual work",
      body: "Browse photo galleries of real jobs — not generic stock photography.",
    },
    {
      title: "Profile, not classifieds",
      body: "Every pro has a proper profile with services, areas, reviews and trust details.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="card p-8 lg:p-14 overflow-hidden relative">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-mint blur-3xl opacity-60" />
        <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-amber-50 blur-3xl opacity-60" />
        <div className="relative grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 reveal">
            <span className="eyebrow">
              <Users size={13} />
              For homeowners
            </span>
            <h2 className="mt-4 h-section">
              Stop guessing who to phone.
              <br />
              Start booking who to trust.
            </h2>
            <p className="mt-5 text-charcoal/70 leading-relaxed">
              FixLocal exists because finding a decent plumber on a Sunday shouldn't feel
              like a gamble. We profile, verify and rank pros so you can pick with
              confidence — in under a minute.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/search" className="btn-primary text-sm">
                Find a pro
                <ArrowRight size={16} />
              </Link>
              <Link to="/quote" className="btn-ghost text-sm">
                Get a free quote
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {points.map((p, i) => (
              <div key={p.title} className="rounded-2xl bg-cream border border-soft p-5 reveal" data-delay={(i + 1) * 100}>
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-trust text-white shrink-0">
                    <CheckMark />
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

function CheckMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ===================== REVIEWS WALL ===================== */

function ReviewsWall() {
  const more = [
    {
      author: "Naledi M.",
      suburb: "Morningside",
      rating: 5,
      body: "Got three quotes within an hour. Chose the guy with the best reviews — he was here the next morning. Pricing was honest.",
      providerName: "FixIt Handyman Durban",
    },
    {
      author: "Mark D.",
      suburb: "Kloof",
      rating: 5,
      body: "Inverter install was clean, properly labelled, and they actually arrived when they said they would. That's rare.",
      providerName: "Mthembu Electrical",
    },
    {
      author: "Tasneem A.",
      suburb: "Ballito",
      rating: 5,
      body: "Two other roofers missed the leak. Coastline found it in twenty minutes and fixed it the same day. No leak since the last storm.",
      providerName: "Coastline Roof Repairs",
    },
    {
      author: "Devon P.",
      suburb: "Mount Edgecombe",
      rating: 5,
      body: "Centurion D5 control board, replaced same visit. Smooth operator now.",
      providerName: "Phoenix Gate Motors",
    },
    {
      author: "Karien W.",
      suburb: "Hilton",
      rating: 5,
      body: "Full exterior repaint. Sanded, filled, primed — properly. House looks brand new and three weeks of rain hasn't touched it.",
      providerName: "Maritzburg Painting Co.",
    },
  ];
  const all = [...featuredReviewsHomepage, ...more];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <Quote size={13} />
          Reviews from real customers
        </span>
        <h2 className="mt-4 h-section">People who'd actually recommend us at a braai.</h2>
      </div>
      <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5">
        {all.map((r, i) => (
          <div
            key={i}
            className="mb-5 break-inside-avoid reveal"
            data-delay={(i % 4) * 100}
          >
            <ReviewCard review={r} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===================== COVERAGE SECTION ===================== */

function CoverageSection() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 reveal">
          <span className="eyebrow">
            <MapPin size={13} />
            Available across South Africa
          </span>
          <h2 className="mt-4 h-section">From Cape Town to Durban North — and growing.</h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            We started in Durban. We now cover KZN, Gauteng and the Western Cape with
            verified pros in 140+ suburbs. New cities every month.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              { city: "Durban metro", count: "1,480 pros" },
              { city: "Johannesburg", count: "1,240 pros" },
              { city: "Cape Town", count: "980 pros" },
              { city: "Pretoria", count: "580 pros" },
            ].map((c) => (
              <div key={c.city} className="rounded-2xl bg-white border border-soft p-4">
                <div className="font-semibold">{c.city}</div>
                <div className="text-xs text-charcoal/55 mt-0.5">{c.count}</div>
              </div>
            ))}
          </div>
          <div className="mt-7">
            <Link to="/search" className="btn-ghost text-sm">
              See all suburbs
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 reveal" data-delay="200">
          <div className="relative rounded-3xl bg-white border border-soft p-4 lg:p-6 shadow-card overflow-hidden">
            <div className="absolute inset-0 bg-mesh opacity-50" />
            <CoverageMap className="relative" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== PROVIDER MONETISATION CTA ===================== */

function ProviderMonetisationCta() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative overflow-hidden rounded-3xl bg-charcoal text-cream p-8 lg:p-16">
        <div className="absolute inset-0 bg-meshDark opacity-60" />
        <div className="absolute inset-0 dot-grid-light opacity-30" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-trust/30 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-amber/15 blur-3xl" />
        <div className="relative grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow-dark reveal">
              <TrendingUp size={13} />
              For tradespeople
            </span>
            <h2 className="mt-5 font-display text-display-1 font-extrabold tracking-tight leading-[1.02] reveal" data-delay="100">
              Run a small business?{" "}
              <span className="text-gradient-amber">Let FixLocal bring the work to you.</span>
            </h2>
            <p className="mt-5 text-cream/75 leading-relaxed max-w-xl text-lg reveal" data-delay="200">
              List for free. Get found by neighbours actually looking for what you do.
              Upgrade when the leads start flowing — from R49/month, zero commission.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 reveal" data-delay="300">
              <Link to="/onboarding" className="btn-amber btn-lg">
                List your business
                <ArrowRight size={16} />
              </Link>
              <Link to="/for-pros" className="btn-outline-light">
                See plans & pricing
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg reveal" data-delay="300">
              {[
                ["12,400+", "Homeowners"],
                ["R49", "From / month"],
                ["0%", "Commission"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-extrabold">{v}</div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-cream/60 font-semibold">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 reveal" data-delay="200">
            <div className="relative">
              <div className="glass-dark rounded-3xl p-6 shadow-cardLg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden">
                    <ProviderCover provider={providers[1]} />
                  </div>
                  <div>
                    <div className="font-semibold">{providers[1].name}</div>
                    <div className="text-[11px] text-cream/60">
                      {providers[1].area} · {providers[1].category}
                    </div>
                  </div>
                  <TrustBadge variant="verified" className="ml-auto" />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {[
                    { v: "47", l: "Leads / mo" },
                    { v: "312", l: "WA clicks" },
                    { v: "4.9", l: "Rating" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-xl bg-white/5 border border-white/10 py-3">
                      <div className="font-display text-xl font-bold">{s.v}</div>
                      <div className="text-[10px] uppercase tracking-wider text-cream/60">
                        {s.l}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-trust text-white">
                    <MessageCircle size={16} />
                  </span>
                  <div className="text-xs text-cream/85 leading-snug">
                    <div className="font-semibold text-white">New WhatsApp lead</div>
                    Sarah from Umhlanga — "Burst geyser, can you come now?"
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-6 -left-6 items-center gap-2 bg-amber text-charcoal rounded-2xl shadow-cardLg p-3 pr-4 animate-floaty">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-charcoal text-amber">
                  <TrendingUp size={16} />
                </span>
                <div className="text-xs">
                  <div className="text-[10px] uppercase tracking-wider font-bold">
                    This month
                  </div>
                  <div className="font-bold">+R38,400 in jobs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== FAQ (HOMEOWNER) ===================== */

function FaqHomeowner() {
  const [open, setOpen] = useState(0);
  const faqs = [
    {
      q: "Is FixLocal free for homeowners?",
      a: "Yes. Always. Searching, messaging, getting quotes, leaving reviews — all free. We make money from optional paid subscriptions for tradespeople who want more visibility.",
    },
    {
      q: "How do I know a pro is legitimate?",
      a: "Look for the green Verified badge. We check ID, business registration, physical address and trade certifications (PIRB, Wireman's Licence, SAQCC, etc.) before a pro can wear the badge.",
    },
    {
      q: "What happens if a pro doesn't show up?",
      a: "Report it inside the app. We track no-shows and they hurt a pro's ranking immediately. Repeated no-shows get the provider removed from FixLocal. We take this seriously.",
    },
    {
      q: "Do I pay through FixLocal?",
      a: "Not yet. For now you quote, invoice and pay the pro directly — exactly like you would today. We're piloting escrow payments and online card payments in 2026.",
    },
    {
      q: "Which cities do you cover?",
      a: "KZN (full coverage), Gauteng metros, Cape Town, Stellenbosch, Port Elizabeth and East London. New cities every month — request yours from the footer.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 reveal">
          <span className="eyebrow">
            <Phone size={13} />
            Quick questions
          </span>
          <h2 className="mt-4 h-section">Common questions from homeowners.</h2>
          <p className="mt-4 text-charcoal/70">
            More questions? WhatsApp us on{" "}
            <span className="font-semibold text-charcoal">+27 31 555 0100</span> — real
            humans, Durban-based.
          </p>
        </div>
        <div className="lg:col-span-8">
          <div className="card divide-y divide-soft reveal" data-delay="100">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="px-5">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full text-left py-5 flex items-center justify-between gap-3"
                  >
                    <span className="font-display text-base sm:text-lg font-bold">
                      {f.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft transition shrink-0 ${
                        isOpen
                          ? "bg-trust text-white border-trust"
                          : "bg-white text-charcoal/60"
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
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

/* ===================== SEO SUBURB LINKS ===================== */

function SeoSuburbLinks() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <MapPin size={13} />
          Find local pros
        </span>
        <h2 className="mt-4 h-section">Trusted services across South Africa</h2>
        <p className="mt-3 text-charcoal/70">
          Browse popular services by neighbourhood. New suburbs added every week.
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {seoSuburbCategoryLinks.map((item, i) => (
          <Link
            key={`${item.suburb}-${item.category}`}
            to={`/search?cat=${item.category.toLowerCase().replace(/ /g, "-")}&loc=${encodeURIComponent(item.suburb)}`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-soft bg-white px-4 py-3.5 hover:border-trust/30 hover:bg-mint/40 transition reveal"
            data-delay={(i % 4) * 100}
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

/* ===================== FINAL CTA ===================== */

function FinalCta() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative overflow-hidden rounded-3xl bg-trust text-white p-10 lg:p-20 text-center">
        <div className="absolute inset-0 dot-grid-light opacity-20" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber/30 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-trust-300/30 blur-3xl" />
        <div className="relative max-w-3xl mx-auto">
          <span className="eyebrow-dark reveal">
            <Sparkles size={13} />
            Ready when you are
          </span>
          <h2 className="mt-5 font-display text-display-1 font-extrabold tracking-tight leading-[1.02] reveal" data-delay="100">
            Stop scrolling WhatsApp groups.
            <br />
            <span className="text-gradient-amber">Find someone you can trust.</span>
          </h2>
          <p className="mt-5 text-white/85 leading-relaxed text-lg reveal" data-delay="200">
            Tell us what's broken and where you are. We'll show you the right person —
            verified, reviewed, ready on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 reveal" data-delay="300">
            <Link to="/search" className="btn-amber btn-lg">
              Find a Pro
              <ArrowRight size={16} />
            </Link>
            <Link to="/quote" className="btn-outline-light btn-lg">
              Get a free quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

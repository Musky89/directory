import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  BadgeCheck,
  Star,
  Share2,
  Heart,
  ChevronLeft,
  CheckCircle2,
  Building2,
  FileBadge,
  ArrowRight,
  Calendar,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import Stars from "../components/Stars.jsx";
import TrustBadge from "../components/TrustBadge.jsx";
import ReviewCard from "../components/ReviewCard.jsx";
import { providers } from "../data/mockData.js";

export default function ProviderPage() {
  const { id } = useParams();
  const provider = providers.find((p) => p.id === id) || providers[0];

  return (
    <PageShell>
      <div className="section pt-6">
        <Link
          to="/search"
          className="inline-flex items-center gap-1 text-sm text-charcoal/60 hover:text-charcoal transition"
        >
          <ChevronLeft size={16} />
          Back to search
        </Link>
      </div>

      <ProviderHero provider={provider} />

      <div className="section mt-10 grid lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-8 space-y-10">
          <About provider={provider} />
          <Services provider={provider} />
          <Gallery provider={provider} />
          <Reviews provider={provider} />
          <AreasServed provider={provider} />
        </div>
        <aside className="lg:col-span-4 space-y-6">
          <ContactBlock provider={provider} />
          <QuoteRequest provider={provider} />
          <BusinessHours provider={provider} />
          <TrustDetails provider={provider} />
        </aside>
      </div>

      <RelatedProviders current={provider} />
    </PageShell>
  );
}

function ProviderHero({ provider }) {
  return (
    <section className="section mt-4">
      <div className="card overflow-hidden">
        <div className="relative h-44 sm:h-56">
          <ProviderCover provider={provider} className="rounded-none" showName={false} />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-white/40 text-charcoal hover:bg-white transition">
              <Heart size={16} />
            </button>
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-white/40 text-charcoal hover:bg-white transition">
              <Share2 size={16} />
            </button>
          </div>
        </div>
        <div className="p-5 sm:p-7 lg:p-8 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <TrustBadge variant="verified" />
              {provider.emergency && <TrustBadge variant="emergency" />}
              <TrustBadge variant="topRated" label={`Top ${provider.category}`} />
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              {provider.name}
            </h1>
            <div className="mt-2 text-sm text-charcoal/70 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={14} className="text-charcoal/40" />
                {provider.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-charcoal/40" />
                {provider.area}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-charcoal/40" />
                {provider.responseTime}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Stars rating={provider.rating} size={18} />
              <span className="font-display text-xl font-bold">
                {provider.rating.toFixed(1)}
              </span>
              <span className="text-sm text-charcoal/60">({provider.reviewCount} reviews)</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-sm text-charcoal/60">
                · {provider.yearsActive} years active
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-2 w-full">
            <a
              href={`https://wa.me/${provider.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp w-full justify-center text-base py-3"
            >
              <MessageCircle size={18} />
              WhatsApp {provider.whatsapp.split(" ").slice(-2).join(" ")}
            </a>
            <a
              href={`tel:${provider.phone.replace(/\s/g, "")}`}
              className="btn-ghost w-full justify-center text-base py-3"
            >
              <Phone size={18} />
              {provider.phone}
            </a>
            <div className="mt-1 text-[11px] text-charcoal/50 text-center">
              Typically replies in {provider.responseTime.replace("Replies in ", "")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ provider }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">About</h2>
      <p className="mt-3 text-charcoal/75 leading-relaxed whitespace-pre-line">
        {provider.longDescription}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {provider.tags.map((t) => (
          <span key={t} className="chip-mint">{t}</span>
        ))}
      </div>
    </section>
  );
}

function Services({ provider }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">Services offered</h2>
      <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
        {provider.services.map((s) => (
          <div
            key={s}
            className="flex items-start gap-3 rounded-xl border border-soft bg-white px-4 py-3"
          >
            <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-mint text-trust-700">
              <CheckCircle2 size={14} />
            </span>
            <span className="text-sm">{s}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-mint/60 border border-trust/15 p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-trust-700">
          Pricing
        </div>
        <div className="mt-1 text-sm text-charcoal/80">{provider.pricing}</div>
      </div>
    </section>
  );
}

function Gallery({ provider }) {
  const [active, setActive] = useState(0);
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">Recent work</h2>
      <p className="mt-1 text-sm text-charcoal/60">
        Photos of actual jobs — no stock photography.
      </p>
      <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-2">
        <div className="col-span-3 sm:col-span-3 row-span-2 aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden border border-soft">
          <div
            className="h-full w-full relative"
            style={{ background: provider.photos[active] }}
          >
            <PatternOverlay />
            <div className="absolute bottom-3 left-3 text-white text-[11px] font-semibold bg-charcoal/50 backdrop-blur px-2 py-1 rounded-full">
              Job #{active + 1} · {provider.area}
            </div>
          </div>
        </div>
        {provider.photos.map((color, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`aspect-square rounded-xl overflow-hidden border-2 transition ${
              active === i ? "border-trust" : "border-soft hover:border-charcoal/30"
            }`}
            style={{ background: color }}
            aria-label={`Job ${i + 1}`}
          >
            <PatternOverlay subtle />
          </button>
        ))}
      </div>
    </section>
  );
}

function PatternOverlay({ subtle = false }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: subtle ? 0.4 : 0.6,
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
        backgroundSize: "12px 12px, 24px 24px",
        backgroundPosition: "0 0, 6px 6px",
      }}
    />
  );
}

function Reviews({ provider }) {
  return (
    <section>
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-display text-2xl font-bold">Reviews</h2>
          <div className="mt-2 flex items-center gap-3">
            <Stars rating={provider.rating} size={18} />
            <span className="font-display text-xl font-bold">{provider.rating.toFixed(1)}</span>
            <span className="text-sm text-charcoal/60">
              based on {provider.reviewCount} real customer reviews
            </span>
          </div>
        </div>
        <button className="btn-ghost text-sm">See all {provider.reviewCount}</button>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {provider.reviews.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
    </section>
  );
}

function AreasServed({ provider }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">Areas served</h2>
      <p className="mt-1 text-sm text-charcoal/60">
        {provider.name} regularly works in these areas. Outside this radius? Just ask.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {provider.areasServed.map((a) => (
          <Link
            key={a}
            to={`/search?cat=${provider.categorySlug}&loc=${encodeURIComponent(a)}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-soft bg-white px-3.5 py-1.5 text-sm text-charcoal/80 hover:border-trust/30 hover:bg-mint/40 transition"
          >
            <MapPin size={13} className="text-trust" />
            {a}
          </Link>
        ))}
      </div>
    </section>
  );
}

function ContactBlock({ provider }) {
  return (
    <div className="card p-5 lg:p-6 sticky top-24">
      <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
        Get in touch
      </div>
      <div className="mt-1 font-display text-lg font-bold">Message the pro directly</div>
      <p className="mt-2 text-sm text-charcoal/60 leading-relaxed">
        FixLocal doesn't sit in the middle. You chat with {provider.name.split(" ")[0]} on
        WhatsApp like you normally would.
      </p>
      <div className="mt-4 space-y-2">
        <a
          href={`https://wa.me/${provider.whatsapp.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp w-full justify-center"
        >
          <MessageCircle size={16} />
          Chat on WhatsApp
        </a>
        <a
          href={`tel:${provider.phone.replace(/\s/g, "")}`}
          className="btn-ghost w-full justify-center"
        >
          <Phone size={16} />
          Call now
        </a>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-cream border border-soft p-3">
          <div className="font-display text-lg font-bold">
            {provider.responseTime.replace("Replies in ~", "")}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-charcoal/50">
            Response
          </div>
        </div>
        <div className="rounded-xl bg-cream border border-soft p-3">
          <div className="font-display text-lg font-bold">{provider.yearsActive} yrs</div>
          <div className="text-[10px] uppercase tracking-wider text-charcoal/50">
            On the tools
          </div>
        </div>
      </div>
    </div>
  );
}

function QuoteRequest({ provider }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="card p-5 lg:p-6">
      <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
        Or request a quote
      </div>
      <div className="mt-1 font-display text-lg font-bold">Tell {provider.name.split(" ")[0]} about the job</div>
      {sent ? (
        <div className="mt-4 rounded-xl bg-mint border border-trust/15 p-4 text-sm text-trust-700">
          <div className="font-semibold">Quote request sent ✓</div>
          <div className="text-charcoal/70 mt-1">
            We've messaged your details over WhatsApp. You'll usually hear back in {provider.responseTime.replace("Replies in ~", "")}.
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-3 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2">
            <input className="input text-sm" placeholder="Your name" required />
            <input className="input text-sm" placeholder="Suburb" required />
          </div>
          <input className="input text-sm" placeholder="WhatsApp number" required />
          <textarea
            rows="3"
            className="input text-sm resize-none"
            placeholder="What needs doing? E.g. burst geyser, need it replaced today."
            required
          ></textarea>
          <button type="submit" className="btn-primary w-full justify-center text-sm">
            Send quote request
            <ArrowRight size={14} />
          </button>
          <div className="text-[11px] text-charcoal/50 text-center">
            We never sell your details. Always free for homeowners.
          </div>
        </form>
      )}
    </div>
  );
}

function BusinessHours({ provider }) {
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between">
        <div className="font-display text-base font-bold inline-flex items-center gap-2">
          <Calendar size={16} className="text-trust" />
          Business hours
        </div>
        <span className="text-[11px] font-semibold text-trust-700 inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-trust animate-pulseDot" />
          Open now
        </span>
      </div>
      <div className="mt-4 divide-y divide-soft text-sm">
        {provider.hours.map((h) => (
          <div key={h.day} className="flex items-center justify-between py-2">
            <span className="text-charcoal/70">{h.day}</span>
            <span className="font-medium">{h.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustDetails({ provider }) {
  const items = [
    {
      icon: BadgeCheck,
      label: "ID verified",
      value: provider.trust.idVerified ? "Yes" : "—",
    },
    {
      icon: MapPin,
      label: "Address verified",
      value: provider.trust.addressVerified ? "Yes" : "—",
    },
    {
      icon: FileBadge,
      label: "Trade certificate",
      value: provider.trust.industryCertified || "—",
    },
    {
      icon: ShieldCheck,
      label: "Insurance",
      value: provider.trust.insurance || "—",
    },
    {
      icon: Star,
      label: "On FixLocal",
      value: `${provider.trust.yearsOnPlatform} ${
        provider.trust.yearsOnPlatform === 1 ? "year" : "years"
      }`,
    },
  ];
  return (
    <div className="card p-5 lg:p-6">
      <div className="font-display text-base font-bold inline-flex items-center gap-2">
        <ShieldCheck size={16} className="text-trust" />
        Verification details
      </div>
      <div className="mt-4 space-y-3">
        {items.map((it) => (
          <div key={it.label} className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-mint text-trust-700 shrink-0">
              <it.icon size={14} />
            </span>
            <div className="text-sm">
              <div className="text-charcoal/60 text-[11px] uppercase tracking-wider font-semibold">
                {it.label}
              </div>
              <div className="text-charcoal font-medium">{it.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RelatedProviders({ current }) {
  const related = providers.filter((p) => p.id !== current.id).slice(0, 3);
  return (
    <section className="section mt-20">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          Other pros near {current.area}
        </h2>
        <Link to="/search" className="btn-ghost text-sm">See more</Link>
      </div>
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {related.map((p) => (
          <Link
            key={p.id}
            to={`/provider/${p.id}`}
            className="card card-hover overflow-hidden flex flex-col"
          >
            <div className="h-32">
              <ProviderCover provider={p} className="rounded-none" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="font-display text-base font-bold leading-tight">{p.name}</div>
                {p.verified && <TrustBadge variant="verified" />}
              </div>
              <div className="text-xs text-charcoal/60 mt-1">{p.category} · {p.area}</div>
              <div className="mt-2 flex items-center gap-1.5">
                <Stars rating={p.rating} size={13} />
                <span className="text-xs font-semibold">{p.rating.toFixed(1)}</span>
                <span className="text-[11px] text-charcoal/50">({p.reviewCount})</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

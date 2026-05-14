import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Sparkles,
  MapPin,
  MessageCircle,
  ShieldCheck,
  BadgeCheck,
  Clock,
  Upload,
  Zap,
  Calendar,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import Stars from "../components/Stars.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import { categories, suburbs, providers } from "../data/mockData.js";

const STEPS = [
  { key: "category", label: "Service", short: "Service" },
  { key: "details", label: "Job details", short: "Details" },
  { key: "location", label: "Where & when", short: "Where" },
  { key: "contact", label: "Your contact", short: "You" },
  { key: "matches", label: "Your matches", short: "Match" },
];

export default function QuoteFlowPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    category: "",
    description: "",
    urgency: "this-week",
    photos: 0,
    location: "",
    propertyType: "house",
    when: "",
    name: "",
    suburb: "",
    whatsapp: "",
    consent: true,
  });

  const update = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const stepProps = { data, update, next, back };

  return (
    <PageShell>
      <section className="hero-bg pb-24">
        <div className="section pt-10 lg:pt-16">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Sparkles size={13} />
              Get a free quote
            </span>
            <h1 className="mt-4 font-display text-display-2 font-extrabold tracking-tight leading-[1.05]">
              Tell us what you need.{" "}
              <span className="text-gradient">We'll match 3 trusted pros.</span>
            </h1>
            <p className="mt-4 text-charcoal/70 leading-relaxed">
              60 seconds, no account, no spam. We pre-fill the WhatsApp message — you
              still hit send.
            </p>
          </div>

          <Stepper step={step} setStep={setStep} />

          <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">
            <div className="card p-6 lg:p-8 min-h-[440px] flex flex-col">
              {step === 0 && <StepCategory {...stepProps} />}
              {step === 1 && <StepDetails {...stepProps} />}
              {step === 2 && <StepLocation {...stepProps} />}
              {step === 3 && <StepContact {...stepProps} />}
              {step === 4 && <StepMatches data={data} setStep={setStep} />}

              {step < 4 && (
                <div className="mt-auto pt-8 flex items-center justify-between gap-3">
                  <button
                    onClick={back}
                    disabled={step === 0}
                    className={`btn-ghost text-sm ${step === 0 ? "opacity-40 pointer-events-none" : ""}`}
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                  <button
                    onClick={next}
                    className="btn-primary text-sm"
                    disabled={
                      (step === 0 && !data.category) ||
                      (step === 1 && !data.description) ||
                      (step === 2 && !data.location) ||
                      (step === 3 && (!data.name || !data.whatsapp))
                    }
                  >
                    {step === 3 ? "Find me 3 matches" : "Continue"}
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>

            <SidePanel data={data} step={step} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Stepper({ step, setStep }) {
  return (
    <div className="mt-8 flex items-center gap-2 sm:gap-3 overflow-x-auto">
      {STEPS.map((s, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <button
            key={s.key}
            onClick={() => i < step && setStep(i)}
            disabled={i > step}
            className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold whitespace-nowrap transition border ${
              active
                ? "bg-charcoal text-white border-charcoal"
                : done
                  ? "bg-mint text-trust-700 border-trust/15 cursor-pointer"
                  : "bg-white text-charcoal/50 border-soft"
            }`}
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                active
                  ? "bg-amber text-charcoal"
                  : done
                    ? "bg-trust text-white"
                    : "bg-cream text-charcoal/40"
              }`}
            >
              {done ? <Check size={11} strokeWidth={3} /> : i + 1}
            </span>
            <span className="hidden sm:inline">{s.label}</span>
            <span className="sm:hidden">{s.short}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ----------------- Step 1: Category ----------------- */

function StepCategory({ data, update }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 1 of 5</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        What needs doing?
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Pick the closest match. Don't see it? Choose "Handyman" — they cover a lot.
      </p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => update("category", c.slug)}
            className={`text-left rounded-2xl border p-4 transition ${
              data.category === c.slug
                ? "border-trust bg-mint/40 shadow-card"
                : "border-soft bg-white hover:border-charcoal/30 hover:shadow-soft"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="font-display text-base font-bold">{c.name}</div>
              {data.category === c.slug && (
                <CheckCircle2 size={16} className="text-trust" />
              )}
            </div>
            <div className="text-xs text-charcoal/55 mt-1">{c.blurb}</div>
            <div className="text-[10px] uppercase tracking-wider text-charcoal/40 mt-2 font-bold">
              {c.count} pros
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ----------------- Step 2: Job details ----------------- */

function StepDetails({ data, update }) {
  const urgencies = [
    { v: "now", l: "Right now", desc: "Within the next 4 hours", icon: Zap, accent: "amber" },
    { v: "today", l: "Today", desc: "Sometime today", icon: Clock, accent: "amber" },
    { v: "this-week", l: "This week", desc: "Within a week", icon: Calendar, accent: "mint" },
    { v: "flexible", l: "Flexible", desc: "Just gathering quotes", icon: Calendar, accent: "mint" },
  ];
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 2 of 5</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Describe the job.
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Be as specific as you can — model numbers, what's broken, what you've tried.
        Better detail = better quotes.
      </p>
      <textarea
        rows="5"
        value={data.description}
        onChange={(e) => update("description", e.target.value)}
        placeholder="e.g. 150L Kwikot geyser, 7 years old, leaking from the bottom. Need a replacement plus PIRB cert. Roof access available."
        className="input mt-5 resize-none text-base"
      />
      <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-soft bg-white px-3 py-2 cursor-pointer hover:bg-cream transition">
        <Upload size={14} className="text-charcoal/55" />
        <span className="text-sm font-medium">Add photos</span>
        <span className="text-[11px] text-charcoal/45">(optional · helps a lot)</span>
      </div>

      <div className="mt-7">
        <div className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
          When do you need it?
        </div>
        <div className="mt-3 grid sm:grid-cols-2 gap-3">
          {urgencies.map((u) => (
            <button
              key={u.v}
              onClick={() => update("urgency", u.v)}
              className={`text-left rounded-2xl border p-4 flex items-start gap-3 transition ${
                data.urgency === u.v
                  ? "border-trust bg-mint/40 shadow-card"
                  : "border-soft bg-white hover:border-charcoal/30"
              }`}
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                  u.accent === "amber" ? "bg-amber-50 text-amber-700" : "bg-mint text-trust-700"
                }`}
              >
                <u.icon size={18} />
              </span>
              <div>
                <div className="font-semibold">{u.l}</div>
                <div className="text-xs text-charcoal/55 mt-0.5">{u.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- Step 3: Location ----------------- */

function StepLocation({ data, update }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 3 of 5</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Where's the job?
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Suburb is enough — we don't need your address. The pro will ask if they need it.
      </p>

      <div className="mt-5 relative">
        <MapPin
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
        />
        <input
          value={data.location}
          onChange={(e) => update("location", e.target.value)}
          placeholder="Type a suburb, e.g. Umhlanga Ridge"
          className="input pl-11 text-base"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {suburbs.slice(0, 9).map((s) => (
          <button
            key={s.name}
            onClick={() => update("location", s.name)}
            className={`text-sm rounded-full border px-3 py-1.5 transition ${
              data.location === s.name
                ? "bg-trust text-white border-trust"
                : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="mt-7">
        <div className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
          Property type
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {[
            { v: "house", l: "House" },
            { v: "apartment", l: "Apartment" },
            { v: "complex", l: "Complex / Estate" },
          ].map((p) => (
            <button
              key={p.v}
              onClick={() => update("propertyType", p.v)}
              className={`rounded-xl border py-3 text-sm font-semibold transition ${
                data.propertyType === p.v
                  ? "bg-charcoal text-white border-charcoal"
                  : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
              }`}
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- Step 4: Contact ----------------- */

function StepContact({ data, update }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 4 of 5</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        How should we ping you?
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        We'll match you with 3 verified pros and pre-fill the WhatsApp intro. You only
        share your number when you actually send the message.
      </p>
      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            Your first name
          </label>
          <input
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Sarah"
            className="input mt-1.5 text-base"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            WhatsApp number
          </label>
          <input
            value={data.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="+27 82 555 0142"
            className="input mt-1.5 text-base"
          />
        </div>
      </div>
      <div className="mt-5 rounded-2xl bg-mint/60 border border-trust/15 p-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-trust text-white shrink-0">
            <ShieldCheck size={16} />
          </span>
          <div className="text-sm">
            <div className="font-semibold">Your number stays private until you message a pro.</div>
            <div className="text-charcoal/65 mt-1 leading-relaxed">
              POPIA-compliant. We never share or sell your details. Cancel the match at any time.
            </div>
          </div>
        </div>
      </div>
      <label className="mt-4 flex items-start gap-2.5 text-sm text-charcoal/70 cursor-pointer">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => update("consent", e.target.checked)}
          className="mt-0.5 accent-trust"
        />
        I agree to FixLocal's terms and consent to my details being shared with the pros I message.
      </label>
    </div>
  );
}

/* ----------------- Step 5: Matches ----------------- */

function StepMatches({ data, setStep }) {
  const filtered = providers
    .filter((p) => !data.category || p.categorySlug === data.category)
    .slice(0, 3);
  const fallback = providers.slice(0, 3);
  const matches = filtered.length ? filtered : fallback;
  const cat = categories.find((c) => c.slug === data.category)?.name || "the job";

  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-trust-700">
        <CheckCircle2 size={14} /> Matched
      </div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Your 3 best matches for {cat}.
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        We've pre-filled a WhatsApp message for each. Tap to send — they'll usually
        reply within an hour.
      </p>

      <div className="mt-6 space-y-3">
        {matches.map((p, i) => (
          <MatchCard key={p.id} provider={p} rank={i + 1} data={data} />
        ))}
      </div>

      <div className="mt-7 rounded-2xl bg-charcoal text-cream p-5 flex items-start gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber text-charcoal shrink-0">
          <Sparkles size={18} />
        </span>
        <div className="flex-1">
          <div className="font-semibold">Want more options?</div>
          <div className="text-sm text-cream/70 mt-1">
            Browse all 42 verified {cat.toLowerCase()} in {data.location || "your area"}.
          </div>
        </div>
        <Link to="/search" className="btn-amber text-sm">
          See all <ArrowRight size={14} />
        </Link>
      </div>

      <button onClick={() => setStep(0)} className="mt-5 text-sm font-semibold text-charcoal/55 hover:text-charcoal inline-flex items-center gap-1">
        <ArrowLeft size={14} /> Start a new quote
      </button>
    </div>
  );
}

function MatchCard({ provider, rank, data }) {
  const message = `Hi ${provider.name.split(" ")[0]}, I'm ${data.name || "[your name]"} from ${data.location || "[suburb]"}. I need help with: ${data.description || "a job"}. Got via FixLocal.`;
  return (
    <div className="rounded-2xl border border-soft bg-white p-4 flex flex-col sm:flex-row gap-4">
      <div className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:w-32 shrink-0">
        <div className="w-14 h-14 sm:w-full sm:h-20 rounded-xl overflow-hidden">
          <ProviderCover provider={provider} />
        </div>
        <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5 self-start sm:self-stretch">
          <span>#{rank} match</span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="font-display text-base font-bold truncate">{provider.name}</div>
          <BadgeCheck size={14} className="text-trust shrink-0" />
        </div>
        <div className="text-xs text-charcoal/60">
          {provider.category} · {provider.area}
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <Stars rating={provider.rating} size={13} />
          <span className="text-xs font-semibold">{provider.rating.toFixed(1)}</span>
          <span className="text-[11px] text-charcoal/50">({provider.reviewCount})</span>
          <span className="text-[11px] text-charcoal/50">· {provider.responseTime.replace("Replies in ~", "responds in ")}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {provider.tags.slice(0, 2).map((t) => (
            <span key={t} className="chip-mint">{t}</span>
          ))}
        </div>
      </div>
      <div className="flex sm:flex-col gap-2 sm:w-44 shrink-0">
        <a
          href={`https://wa.me/${provider.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp flex-1 sm:w-full justify-center text-sm"
        >
          <MessageCircle size={14} /> Send WhatsApp
        </a>
        <Link
          to={`/provider/${provider.id}`}
          className="btn-ghost flex-1 sm:w-full justify-center text-sm"
        >
          View profile
        </Link>
      </div>
    </div>
  );
}

/* ----------------- Side summary panel ----------------- */

function SidePanel({ data, step }) {
  return (
    <aside className="hidden lg:block sticky top-24 space-y-4">
      <div className="card p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">
          Your request
        </div>
        <div className="mt-3 space-y-2.5 text-sm">
          <RowItem label="Service" value={categoryLabel(data.category)} placeholder="Not selected" />
          <RowItem label="Urgency" value={urgencyLabel(data.urgency)} />
          <RowItem label="Location" value={data.location} placeholder="Not set" />
          <RowItem label="Property" value={data.propertyType?.replace(/^\w/, (c) => c.toUpperCase())} />
          <RowItem label="Contact" value={data.name} placeholder="Not set" />
        </div>
        <div className="mt-5 pt-5 border-t border-soft text-[11px] text-charcoal/55 flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-trust" />
          POPIA compliant · 0% commission · 100% free for homeowners
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-trust" />
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            Why FixLocal
          </div>
        </div>
        <ul className="mt-3 space-y-2 text-sm text-charcoal/70">
          <li className="flex items-start gap-2">
            <Check size={14} className="text-trust mt-0.5 shrink-0" />
            Pros are ID, address & trade verified
          </li>
          <li className="flex items-start gap-2">
            <Check size={14} className="text-trust mt-0.5 shrink-0" />
            Real reviews from real customers
          </li>
          <li className="flex items-start gap-2">
            <Check size={14} className="text-trust mt-0.5 shrink-0" />
            One-tap WhatsApp — no callbacks
          </li>
          <li className="flex items-start gap-2">
            <Check size={14} className="text-trust mt-0.5 shrink-0" />
            48-hour dispute resolution
          </li>
        </ul>
      </div>

      {step === 4 && (
        <div className="card p-5 bg-charcoal text-cream border-charcoal">
          <div className="text-xs font-bold uppercase tracking-wider text-amber">
            You're matched
          </div>
          <div className="mt-1 font-display text-lg font-extrabold">
            3 pros are waiting on your message.
          </div>
        </div>
      )}
    </aside>
  );
}

function RowItem({ label, value, placeholder = "—" }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold pt-0.5">
        {label}
      </span>
      <span className={`text-right font-medium ${value ? "text-charcoal" : "text-charcoal/35"} max-w-[60%] truncate`}>
        {value || placeholder}
      </span>
    </div>
  );
}

function categoryLabel(slug) {
  return categories.find((c) => c.slug === slug)?.name || "";
}
function urgencyLabel(v) {
  return {
    now: "Right now (4h)",
    today: "Today",
    "this-week": "This week",
    flexible: "Flexible",
  }[v] || "";
}

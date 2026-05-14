import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Sparkles,
  MapPin,
  ShieldCheck,
  Upload,
  Wrench,
  Briefcase,
  Award,
  Receipt,
  Plus,
  X,
  BadgeCheck,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import Stars from "../components/Stars.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import { categories, suburbs, pricingPlans } from "../data/mockData.js";

const STEPS = [
  { key: "business", label: "Business", icon: Briefcase },
  { key: "services", label: "Services", icon: Wrench },
  { key: "areas", label: "Areas", icon: MapPin },
  { key: "verify", label: "Verify", icon: ShieldCheck },
  { key: "plan", label: "Plan", icon: Receipt },
  { key: "done", label: "Done", icon: CheckCircle2 },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    businessName: "",
    category: "",
    years: 5,
    description: "",
    services: [],
    serviceInput: "",
    areas: ["Durban North"],
    areaInput: "",
    docs: {
      id: false,
      cipc: false,
      cert: false,
      address: false,
    },
    plan: "pro",
  });

  const update = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const updateDoc = (k, v) =>
    setData((d) => ({ ...d, docs: { ...d.docs, [k]: v } }));
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const props = { data, update, updateDoc, next, back };

  return (
    <PageShell>
      <section className="hero-bg pb-24">
        <div className="section pt-10 lg:pt-16">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Briefcase size={13} />
              List your business
            </span>
            <h1 className="mt-4 font-display text-display-2 font-extrabold tracking-tight leading-[1.05]">
              Your FixLocal profile, in{" "}
              <span className="text-gradient">15 minutes.</span>
            </h1>
            <p className="mt-4 text-charcoal/70 leading-relaxed">
              Six quick steps. Once you're verified, your profile goes live to thousands
              of homeowners in your area.
            </p>
          </div>

          <Stepper step={step} setStep={setStep} />

          <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">
            <div className="card p-6 lg:p-8 min-h-[500px] flex flex-col">
              {step === 0 && <StepBusiness {...props} />}
              {step === 1 && <StepServices {...props} />}
              {step === 2 && <StepAreas {...props} />}
              {step === 3 && <StepVerify {...props} />}
              {step === 4 && <StepPlan {...props} />}
              {step === 5 && <StepDone data={data} />}

              {step < 5 && (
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
                      (step === 0 && (!data.businessName || !data.category)) ||
                      (step === 1 && data.services.length === 0) ||
                      (step === 2 && data.areas.length === 0)
                    }
                  >
                    {step === 4 ? "Submit for verification" : "Continue"}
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
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

/* ----------------- Step 1: Business ----------------- */

function StepBusiness({ data, update }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 1 of 6</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Tell us about your business.
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        The basics that go on your public profile. You can change all of this later.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            Business name
          </label>
          <input
            value={data.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            placeholder="e.g. Durban North Plumbing Co."
            className="input mt-1.5 text-base"
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            What's your trade?
          </label>
          <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => update("category", c.slug)}
                className={`text-left rounded-xl border p-3 transition ${
                  data.category === c.slug
                    ? "border-trust bg-mint/40"
                    : "border-soft bg-white hover:border-charcoal/30"
                }`}
              >
                <div className="text-sm font-semibold flex items-center justify-between gap-2">
                  {c.name}
                  {data.category === c.slug && (
                    <CheckCircle2 size={14} className="text-trust" />
                  )}
                </div>
                <div className="text-[11px] text-charcoal/50 mt-0.5">{c.blurb}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            Years on the tools
          </label>
          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="40"
              value={data.years}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                update("years", v);
                e.target.style.setProperty("--val", `${(v / 40) * 100}%`);
              }}
              className="flex-1"
              style={{ "--val": `${(data.years / 40) * 100}%` }}
            />
            <div className="font-display text-xl font-extrabold w-16 text-right">
              {data.years} yrs
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
            Quick blurb (1–2 sentences)
          </label>
          <textarea
            rows="3"
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Family-run plumbing team handling burst pipes, geyser swaps and blocked drains across the Durban North coast."
            className="input mt-1.5 resize-none text-base"
          />
        </div>
      </div>
    </div>
  );
}

/* ----------------- Step 2: Services ----------------- */

function StepServices({ data, update }) {
  const suggestions = {
    plumbers: ["Burst pipe repair", "Geyser installation", "Drain unblocking", "Leak detection", "PIRB certificates"],
    electricians: ["CoC inspections", "DB upgrades", "Inverter installs", "Solar PV", "Plug & light repairs"],
    handymen: ["TV mounting", "Shelving", "Door & lock repairs", "Patching & filling", "Furniture assembly"],
    carpenters: ["Built-in cupboards", "Doors", "Decking", "Custom joinery", "Skirtings"],
    painters: ["Interior", "Exterior", "Damp treatment", "Roof painting", "Wallpaper removal"],
    "appliance-repair": ["Fridge repair", "Washing machine", "Dishwasher", "Tumble dryer", "Oven & stove"],
    "gate-motors": ["Sliding gate install", "Swing gate install", "Battery replacement", "Remote programming"],
    "roof-repairs": ["Leak detection", "Tile replacement", "Ridge & valley", "IBR sheeting", "Gutter repair"],
    waterproofing: ["Damp treatment", "Torch-on", "Roof sealing", "Basement waterproofing"],
    aircon: ["Split unit install", "Aircon service", "Regassing", "Fault diagnosis"],
  };
  const list = suggestions[data.category] || [];

  const addService = (s) => {
    if (!s.trim()) return;
    if (data.services.includes(s)) return;
    update("services", [...data.services, s]);
    update("serviceInput", "");
  };
  const removeService = (s) =>
    update("services", data.services.filter((x) => x !== s));

  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 2 of 6</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        What do you actually do?
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Add the specific services you offer. The more specific, the better you'll rank
        for searches like "leak detection Durban North".
      </p>

      <div className="mt-5 flex gap-2">
        <input
          value={data.serviceInput}
          onChange={(e) => update("serviceInput", e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addService(data.serviceInput);
            }
          }}
          placeholder="Type a service and press Enter"
          className="input flex-1 text-base"
        />
        <button
          onClick={() => addService(data.serviceInput)}
          className="btn-primary text-sm"
        >
          <Plus size={14} /> Add
        </button>
      </div>

      {list.length > 0 && (
        <div className="mt-4">
          <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold mb-2">
            Suggested for your trade
          </div>
          <div className="flex flex-wrap gap-2">
            {list.map((s) => (
              <button
                key={s}
                onClick={() => addService(s)}
                disabled={data.services.includes(s)}
                className={`text-sm rounded-full border px-3 py-1.5 transition ${
                  data.services.includes(s)
                    ? "bg-mint border-trust/30 text-trust-700"
                    : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
                }`}
              >
                {data.services.includes(s) ? <Check size={12} className="inline -mt-0.5 mr-1" /> : <Plus size={12} className="inline -mt-0.5 mr-1" />}
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold mb-2">
          Your services ({data.services.length})
        </div>
        {data.services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-soft p-6 text-center text-sm text-charcoal/50">
            Add at least 3 services to continue.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {data.services.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal text-cream text-sm px-3 py-1.5 font-semibold"
              >
                {s}
                <button
                  onClick={() => removeService(s)}
                  className="opacity-70 hover:opacity-100"
                  aria-label="Remove"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------- Step 3: Areas ----------------- */

function StepAreas({ data, update }) {
  const addArea = (s) => {
    if (!s.trim()) return;
    if (data.areas.includes(s)) return;
    update("areas", [...data.areas, s]);
    update("areaInput", "");
  };
  const removeArea = (s) =>
    update("areas", data.areas.filter((x) => x !== s));

  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 3 of 6</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Where do you work?
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Add the suburbs you regularly take jobs in. We use this for search matching —
        be honest, customers notice if you can't actually get there.
      </p>

      <div className="mt-5 flex gap-2">
        <div className="relative flex-1">
          <MapPin
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
          />
          <input
            value={data.areaInput}
            onChange={(e) => update("areaInput", e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addArea(data.areaInput);
              }
            }}
            placeholder="Type a suburb and press Enter"
            className="input pl-10 text-base"
          />
        </div>
        <button
          onClick={() => addArea(data.areaInput)}
          className="btn-primary text-sm"
        >
          <Plus size={14} /> Add
        </button>
      </div>

      <div className="mt-4">
        <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold mb-2">
          Popular suburbs
        </div>
        <div className="flex flex-wrap gap-2">
          {suburbs.slice(0, 12).map((s) => (
            <button
              key={s.name}
              onClick={() => addArea(s.name)}
              disabled={data.areas.includes(s.name)}
              className={`text-sm rounded-full border px-3 py-1.5 transition ${
                data.areas.includes(s.name)
                  ? "bg-mint border-trust/30 text-trust-700"
                  : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold mb-2">
          Your service areas ({data.areas.length})
        </div>
        <div className="flex flex-wrap gap-2">
          {data.areas.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1.5 rounded-full bg-trust text-white text-sm px-3 py-1.5 font-semibold"
            >
              <MapPin size={12} />
              {s}
              <button
                onClick={() => removeArea(s)}
                className="opacity-70 hover:opacity-100"
                aria-label="Remove"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------- Step 4: Verify ----------------- */

function StepVerify({ data, updateDoc }) {
  const items = [
    { k: "id", title: "South African ID", body: "Front + back, or your smart ID card.", icon: BadgeCheck },
    { k: "cipc", title: "Business registration (optional)", body: "CIPC company registration if you've registered.", icon: Briefcase },
    { k: "cert", title: "Trade certificate", body: "PIRB / Wireman / SAQCC / MBSA — whichever applies.", icon: Award },
    { k: "address", title: "Proof of address", body: "Utility bill, lease or municipal account < 3 months.", icon: MapPin },
  ];
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 4 of 6</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Upload your documents.
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        We verify every provider against Home Affairs, CIPC and the relevant trade body.
        Takes 1–3 business days. You'll be live the moment it's done.
      </p>

      <div className="mt-5 space-y-3">
        {items.map((it) => {
          const done = !!data.docs[it.k];
          return (
            <div
              key={it.k}
              className={`rounded-2xl border p-4 flex items-center gap-4 transition ${
                done ? "border-trust bg-mint/40" : "border-soft bg-white hover:border-charcoal/30"
              }`}
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl shrink-0 ${
                  done ? "bg-trust text-white" : "bg-mint text-trust-700"
                }`}
              >
                {done ? <Check size={20} strokeWidth={3} /> : <it.icon size={20} />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold flex items-center gap-2">
                  {it.title}
                  {done && (
                    <span className="text-[10px] font-bold text-trust-700 bg-white border border-trust/15 rounded-full px-1.5 py-0.5">
                      Uploaded
                    </span>
                  )}
                </div>
                <div className="text-xs text-charcoal/55 mt-0.5">{it.body}</div>
              </div>
              <button
                onClick={() => updateDoc(it.k, !done)}
                className={done ? "btn-ghost text-sm" : "btn-primary text-sm"}
              >
                {done ? <><Check size={14} /> Done</> : <><Upload size={14} /> Upload</>}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-mint/60 border border-trust/15 p-4 text-sm text-charcoal/75 leading-relaxed">
        <div className="font-semibold text-trust-700 flex items-center gap-1.5">
          <ShieldCheck size={14} /> What happens next
        </div>
        Your documents are encrypted and reviewed by our Trust team. You'll get a
        WhatsApp notification when verification completes — usually in 24–72 hours.
      </div>
    </div>
  );
}

/* ----------------- Step 5: Plan ----------------- */

function StepPlan({ data, update }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Step 5 of 6</div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Choose your starting plan.
      </h2>
      <p className="mt-2 text-sm text-charcoal/60">
        Start free, upgrade once you see leads coming in. You can change plans at any
        time from your dashboard.
      </p>

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        {pricingPlans.map((p) => {
          const id = p.name.toLowerCase();
          const selected = data.plan === id;
          return (
            <button
              key={p.name}
              onClick={() => update("plan", id)}
              className={`text-left rounded-2xl border p-5 transition relative ${
                selected
                  ? "border-trust bg-mint/30 shadow-card"
                  : "border-soft bg-white hover:border-charcoal/30"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <div className="font-display text-lg font-bold">{p.name}</div>
                <div className="text-right">
                  <div className="font-display text-2xl font-extrabold">{p.price}</div>
                  <div className="text-[11px] text-charcoal/55">{p.period}</div>
                </div>
              </div>
              <div className="text-xs text-charcoal/60 mt-1">{p.tagline}</div>
              <ul className="mt-3 space-y-1.5">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-[12px] text-charcoal/75">
                    <Check size={12} className="text-trust shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              {selected && (
                <div className="absolute top-3 right-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-trust text-white">
                  <Check size={14} strokeWidth={3} />
                </div>
              )}
              {p.highlight && (
                <span className="absolute -top-2.5 left-5 inline-flex items-center gap-1 rounded-full bg-amber text-charcoal text-[10px] font-bold px-2 py-0.5">
                  ★ Most popular
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-charcoal text-cream p-4 flex items-start gap-3">
        <Sparkles size={18} className="text-amber shrink-0 mt-0.5" />
        <div className="text-sm">
          <div className="font-semibold text-amber">First month free</div>
          <div className="text-cream/70 mt-0.5">
            New providers get 30 days of any paid plan free. No card needed today.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------- Step 6: Done ----------------- */

function StepDone({ data }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-trust-700">
        <CheckCircle2 size={14} /> All set
      </div>
      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
        Welcome to FixLocal, {data.businessName.split(" ")[0] || "friend"}.
      </h2>
      <p className="mt-3 text-charcoal/70 leading-relaxed">
        Your profile is in the queue for verification. We'll WhatsApp you the moment
        it's live — usually within 24–72 hours. In the meantime, here's a preview of
        what customers will see.
      </p>

      <div className="mt-7 rounded-2xl border border-soft bg-white overflow-hidden">
        <div className="h-28 relative">
          <ProviderCover
            provider={{
              name: data.businessName || "Your Business",
              category: categoryName(data.category) || "Trade",
              area: data.areas[0] || "Your area",
              coverColor: "#127C56",
            }}
            className="rounded-none"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2">
            <div className="font-display text-lg font-bold">
              {data.businessName || "Your Business"}
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber/30 rounded-full px-2 py-0.5">
              Pending verification
            </span>
          </div>
          <div className="text-xs text-charcoal/55 mt-0.5">
            {categoryName(data.category) || "Trade"} · {data.areas[0] || "Area"}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Stars rating={0} />
            <span className="text-[11px] text-charcoal/45">No reviews yet</span>
          </div>
          <div className="mt-3 text-sm text-charcoal/75 line-clamp-2">
            {data.description || "Your description will appear here."}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.services.slice(0, 4).map((s) => (
              <span key={s} className="chip-mint">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-3">
        {[
          { label: "Plan", value: planLabel(data.plan), icon: Receipt },
          { label: "Services", value: `${data.services.length} added`, icon: Wrench },
          { label: "Areas", value: `${data.areas.length} suburbs`, icon: MapPin },
        ].map((b) => (
          <div key={b.label} className="rounded-xl bg-cream border border-soft p-4 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mint text-trust-700">
              <b.icon size={16} />
            </span>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold">{b.label}</div>
              <div className="text-sm font-semibold">{b.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/dashboard" className="btn-primary text-sm">
          Go to my dashboard
          <ArrowRight size={14} />
        </Link>
        <Link to="/for-pros" className="btn-ghost text-sm">
          Back to plans
        </Link>
      </div>
    </div>
  );
}

/* ----------------- Side preview panel ----------------- */

function SidePanel({ data, step }) {
  return (
    <aside className="hidden lg:block sticky top-24 space-y-4">
      <div className="card overflow-hidden">
        <div className="h-24">
          <ProviderCover
            provider={{
              name: data.businessName || "Your Business",
              category: categoryName(data.category) || "Trade",
              area: data.areas[0] || "Your area",
              coverColor: "#127C56",
            }}
            className="rounded-none"
          />
        </div>
        <div className="p-5">
          <div className="text-[10px] uppercase tracking-wider text-trust-700 font-bold">
            Profile preview
          </div>
          <div className="mt-1 font-display text-base font-bold truncate">
            {data.businessName || "Your business name"}
          </div>
          <div className="text-[11px] text-charcoal/55 truncate">
            {categoryName(data.category) || "Trade"} · {data.areas[0] || "Area"}
          </div>
          <div className="mt-2 flex items-center gap-1">
            <Stars rating={0} size={11} />
            <span className="text-[10px] text-charcoal/45">No reviews yet</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {data.services.slice(0, 3).map((s) => (
              <span key={s} className="text-[10px] font-bold bg-mint text-trust-700 border border-trust/15 rounded-full px-2 py-0.5">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-charcoal/55">
          Progress
        </div>
        <div className="mt-3 h-2 rounded-full bg-cream border border-soft overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-trust to-trust-600 transition-all"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
        <div className="text-[11px] text-charcoal/55 mt-2">
          {Math.round((step / 5) * 100)}% complete · {6 - step} steps to go
        </div>
        <div className="mt-4 pt-4 border-t border-soft text-[11px] text-charcoal/55 flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-trust" />
          Documents are encrypted in transit & at rest
        </div>
      </div>
    </aside>
  );
}

function categoryName(slug) {
  return categories.find((c) => c.slug === slug)?.name || "";
}
function planLabel(plan) {
  const map = {
    free: "Free · R0",
    starter: "Starter · R49/mo",
    pro: "Pro · R99/mo",
    featured: "Featured · R199/mo",
  };
  return map[plan] || plan;
}

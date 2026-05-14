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
  Briefcase,
  Wallet,
  Calculator,
  Eye,
  PlayCircle,
  Quote,
  Award,
  Receipt,
  Zap,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import PricingCard from "../components/PricingCard.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import Stars from "../components/Stars.jsx";
import TrustBadge from "../components/TrustBadge.jsx";
import Counter from "../components/Counter.jsx";
import Avatar from "../components/Avatar.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";
import PressMarquee from "../components/PressMarquee.jsx";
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
      <ProSocialBand />
      <ProblemForPros />
      <Benefits />
      <DashboardPreview />
      <RoiCalculator />
      <ExampleProfile />
      <Pricing />
      <Comparison />
      <SuccessStories />
      <Faqs />
      <FinalCta />
    </PageShell>
  );
}

/* ===================== HERO ===================== */

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg grain -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-12 lg:pb-24">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-amber-50 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-mint blur-3xl pointer-events-none" />

      <div className="section relative grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <span className="eyebrow reveal">
            <Briefcase size={13} />
            For South African tradespeople
          </span>
          <h1 className="mt-6 font-display text-display-xl text-charcoal leading-[0.96] reveal" data-delay="100">
            More of the right{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-gradient">jobs.</span>
              <span className="absolute left-0 right-0 bottom-1 h-3 bg-amber/35 -z-0" />
            </span>
            <br />
            Less chasing them down.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-charcoal/70 max-w-xl leading-relaxed reveal" data-delay="200">
            FixLocal puts your business in front of homeowners actively looking for what
            you do. No lead-bidding, no commission, no nonsense — just direct WhatsApp
            enquiries from real customers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 reveal" data-delay="300">
            <Link to="/onboarding" className="btn-primary btn-lg">
              List your business — free
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn-ghost">
              <PlayCircle size={16} />
              See the dashboard
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-charcoal/70 reveal" data-delay="400">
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
              0% commission, ever
            </span>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md reveal" data-delay="400">
            <Stat v={2480} suffix="+" label="Pros listed" />
            <Stat v={47} prefix="R" suffix="M" decimals={1} label="In jobs done" />
            <Stat v={4.9} decimals={1} label="Avg rating" />
          </div>
        </div>

        <div className="lg:col-span-5 relative reveal" data-delay="200">
          <DashboardCard />
        </div>
      </div>
    </section>
  );
}

function Stat({ v, prefix, suffix, decimals = 0, label }) {
  return (
    <div>
      <div className="font-display text-3xl font-extrabold tracking-tight">
        <Counter to={v} prefix={prefix || ""} suffix={suffix || ""} decimals={decimals} />
      </div>
      <div className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55 font-semibold mt-0.5">
        {label}
      </div>
    </div>
  );
}

function DashboardCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-mesh blur-2xl opacity-80 pointer-events-none" />
      <div className="relative bg-white border border-soft rounded-3xl p-5 shadow-cardLg">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
            Your dashboard, this month
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5">
            <TrendingUp size={11} /> +24%
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {[
            { v: "47", l: "Leads", c: "bg-mint text-trust-700" },
            { v: "312", l: "WhatsApp", c: "bg-amber-50 text-amber-700" },
            { v: "1.2k", l: "Profile views", c: "bg-charcoal text-cream" },
          ].map((s) => (
            <div key={s.l} className={`${s.c} rounded-xl p-3 text-center`}>
              <div className="font-display text-2xl font-extrabold">{s.v}</div>
              <div className="text-[10px] uppercase tracking-wider opacity-80">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Bar chart sparkline */}
        <div className="mt-4 rounded-2xl bg-cream border border-soft p-4">
          <div className="flex items-center justify-between">
            <div className="text-[11px] uppercase tracking-wider text-charcoal/50 font-semibold">
              WhatsApp clicks · last 30 days
            </div>
            <div className="text-[11px] font-bold text-trust-700">312 ↑</div>
          </div>
          <div className="mt-3 h-20 flex items-end gap-[3px]">
            {[5, 7, 6, 9, 8, 11, 9, 12, 14, 13, 11, 15, 14, 18, 16, 20, 19, 22, 24, 22, 26, 25, 28, 26, 30, 28, 32, 30, 34, 33].map(
              (v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-trust-700 to-trust-300"
                  style={{ height: `${(v / 34) * 100}%` }}
                />
              )
            )}
          </div>
        </div>

        {/* Latest leads */}
        <div className="mt-4 rounded-2xl bg-white border border-soft p-3">
          <div className="text-[11px] uppercase tracking-wider text-charcoal/50 font-semibold px-1">
            Latest leads
          </div>
          <div className="mt-1 divide-y divide-soft">
            {[
              { name: "Sarah M.", body: "Burst geyser, can you come now?", suburb: "Umhlanga", channel: "WA", time: "12m" },
              { name: "Pravesh N.", body: "Quote for solar geyser please.", suburb: "Durban North", channel: "Quote", time: "1h" },
              { name: "Lerato K.", body: "Leak under the kitchen sink.", suburb: "La Lucia", channel: "WA", time: "3h" },
            ].map((l) => (
              <div key={l.name} className="py-2.5 flex items-center gap-3 px-1">
                <Avatar name={l.name} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold truncate">
                    {l.name} <span className="text-charcoal/40">· {l.suburb}</span>
                  </div>
                  <div className="text-[11px] text-charcoal/60 truncate">{l.body}</div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5">
                    {l.channel}
                  </span>
                  <div className="text-[10px] text-charcoal/50 mt-1">{l.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tip */}
        <div className="mt-4 rounded-2xl bg-charcoal text-cream p-3 flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber text-charcoal shrink-0">
            <Sparkles size={16} />
          </span>
          <div className="text-xs">
            <div className="font-semibold text-amber">Upgrade tip</div>
            <div className="text-cream/70">
              3 homeowners searched "gate motors Phoenix" this week.
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex absolute -left-6 -bottom-6 items-center gap-3 bg-white border border-soft rounded-2xl shadow-cardLg p-4 animate-floaty">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mint text-trust-700">
          <MessageCircle size={16} />
        </span>
        <div className="text-xs">
          <div className="font-semibold">+1 new lead</div>
          <div className="text-charcoal/50">on WhatsApp · just now</div>
        </div>
      </div>

      <div
        className="hidden lg:flex absolute -right-6 top-12 items-center gap-3 bg-amber text-charcoal rounded-2xl shadow-cardLg p-3 pr-5 animate-floatySlow"
        style={{ animationDelay: "1.5s" }}
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-charcoal text-amber">
          <Receipt size={16} />
        </span>
        <div className="text-xs">
          <div className="font-bold">R38,400</div>
          <div className="text-charcoal/60 text-[10px] uppercase tracking-wider">In jobs · 30 days</div>
        </div>
      </div>
    </div>
  );
}

/* ===================== SOCIAL BAND ===================== */

function ProSocialBand() {
  return (
    <section className="section mt-12 lg:mt-16 reveal">
      <PressMarquee label="Joined by 2,480+ small businesses" />
    </section>
  );
}

/* ===================== PROBLEM FOR PROS ===================== */

function ProblemForPros() {
  const items = [
    {
      icon: Phone,
      title: "Word-of-mouth dries up.",
      body: "Especially in winter, when nobody's renovating. You need a steady tap of leads, not famine-and-feast.",
    },
    {
      icon: Wallet,
      title: "Lead-bidding sites take a cut.",
      body: "And send the same lead to five competitors. You spend half your day quoting jobs you'll never get.",
    },
    {
      icon: Eye,
      title: "Facebook ads don't work.",
      body: "You're a plumber, not a marketer. R4,000 a month and you can't even tell which calls came from where.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <Zap size={13} />
            The problem
          </span>
          <h2 className="mt-5 h-section reveal" data-delay="100">
            Good tradesmen, bad marketing channels.
          </h2>
          <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            Most small trade businesses don't have a customer problem. They have a{" "}
            <em>finding customers</em> problem. We built FixLocal to fix that one
            specific thing — without taking a cut.
          </p>
        </div>
        <div className="lg:col-span-7 space-y-4">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="card p-6 flex items-start gap-5 reveal"
              data-delay={(i + 1) * 100}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700 shrink-0">
                <it.icon size={20} />
              </span>
              <div>
                <div className="font-display text-lg font-bold leading-tight">{it.title}</div>
                <p className="mt-1 text-sm text-charcoal/70 leading-relaxed">{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== BENEFITS ===================== */

function Benefits() {
  const items = [
    {
      icon: TrendingUp,
      title: "Show up where homeowners look.",
      body: "Your profile ranks in suburb-specific searches. We rank verified, well-reviewed pros higher — never pay-to-play.",
    },
    {
      icon: MessageCircle,
      title: "Customers WhatsApp you direct.",
      body: "Every lead opens a WhatsApp chat with you — not us. No middleman, no lead-bidding, no rotating you off when you don't pay enough.",
    },
    {
      icon: ShieldCheck,
      title: "Look as credible as you are.",
      body: "Verified badge, trade certificates, real reviews, photo gallery. The things small businesses can't show off on Facebook.",
    },
    {
      icon: Wallet,
      title: "Predictable price. 0% commission.",
      body: "From R49/month. We never take a cut of the job. You quote, invoice and get paid directly — like you do today.",
    },
  ];

  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <Sparkles size={13} />
          Why FixLocal works
        </span>
        <h2 className="mt-4 h-section">A directory designed by someone who's actually been a tradesman.</h2>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((it, i) => (
          <div key={it.title} className="card p-6 flex flex-col reveal" data-delay={(i + 1) * 100}>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-trust-700">
              <it.icon size={22} strokeWidth={2.2} />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug">{it.title}</h3>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===================== DASHBOARD PREVIEW ===================== */

function DashboardPreview() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 reveal">
          <span className="eyebrow">
            <Eye size={13} />
            Provider dashboard
          </span>
          <h2 className="mt-4 h-section">See every lead, every click, every review — in one place.</h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            Built for tradespeople, not data analysts. Every metric you actually care
            about, plus a notifications inbox that surfaces leads the moment they come
            in.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Real-time WhatsApp lead inbox",
              "Profile views, calls, clicks — by source",
              "Review stream + one-tap response",
              "Featured slot ROI tracking",
              "30-day performance trend with goals",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-trust text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Link to="/dashboard" className="btn-ghost text-sm">
              <PlayCircle size={14} />
              Take the dashboard for a spin
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 reveal" data-delay="200">
          <div className="relative rounded-3xl border border-soft bg-white shadow-cardLg overflow-hidden">
            <div className="px-4 py-3 border-b border-soft flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <div className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="ml-auto text-[11px] text-charcoal/50 font-mono">
                fixlocal.co.za/dashboard
              </div>
            </div>
            <div className="grid grid-cols-12 min-h-[420px]">
              <aside className="col-span-3 border-r border-soft p-3 bg-cream/50">
                {["Overview", "Inbox", "Profile", "Reviews", "Photos", "Billing"].map((l, i) => (
                  <div
                    key={l}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium mb-1 ${
                      i === 0 ? "bg-charcoal text-white" : "text-charcoal/70"
                    }`}
                  >
                    {l === "Inbox" && (
                      <span className="ml-auto text-[9px] font-bold bg-amber text-charcoal rounded-full px-1.5 py-0.5">
                        5
                      </span>
                    )}
                    <span>{l}</span>
                  </div>
                ))}
              </aside>
              <div className="col-span-9 p-4">
                <div className="text-[10px] uppercase tracking-wider text-charcoal/50 font-bold">
                  Welcome back
                </div>
                <div className="font-display text-lg font-extrabold">Durban North Plumbing Co.</div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[
                    { v: "47", l: "Leads" },
                    { v: "312", l: "WA" },
                    { v: "1.2k", l: "Views" },
                    { v: "4.9", l: "Rating" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-lg bg-cream border border-soft p-2 text-center">
                      <div className="font-display text-lg font-bold">{s.v}</div>
                      <div className="text-[9px] uppercase text-charcoal/50">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-lg bg-cream border border-soft p-3">
                  <div className="text-[10px] uppercase tracking-wider text-charcoal/50 font-bold">
                    Recent leads
                  </div>
                  {[
                    { n: "Sarah M.", j: "Burst geyser — urgent", s: "New" },
                    { n: "Pravesh N.", j: "Solar geyser quote", s: "New" },
                    { n: "Lerato K.", j: "Leak under sink", s: "Replied" },
                  ].map((l) => (
                    <div key={l.n} className="mt-2 flex items-center gap-2 text-[11px]">
                      <Avatar name={l.n} size={22} />
                      <div className="flex-1 truncate">
                        <span className="font-semibold">{l.n}</span>
                        <span className="text-charcoal/55"> · {l.j}</span>
                      </div>
                      <span
                        className={`text-[9px] font-bold rounded-full px-1.5 py-0.5 ${
                          l.s === "New"
                            ? "bg-amber text-charcoal"
                            : "bg-mint text-trust-700"
                        }`}
                      >
                        {l.s}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-lg bg-charcoal text-cream p-3 flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-amber text-charcoal">
                    <Sparkles size={12} />
                  </span>
                  <div className="text-[10px]">
                    <div className="font-semibold text-amber">Featured slots free this month</div>
                    <div className="text-cream/70">Upgrade to be #1 for "Plumbers Durban North"</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== ROI CALCULATOR ===================== */

function RoiCalculator() {
  const [leads, setLeads] = useState(20);
  const [conversion, setConversion] = useState(35);
  const [jobValue, setJobValue] = useState(2500);
  const [plan, setPlan] = useState("pro");

  const planCost = { free: 0, starter: 49, pro: 99, featured: 199 }[plan];
  const wonJobs = Math.round((leads * conversion) / 100);
  const revenue = wonJobs * jobValue;
  const profit = revenue - planCost;

  const setVal = (e) => {
    const t = e.target;
    const min = parseFloat(t.min);
    const max = parseFloat(t.max);
    const val = parseFloat(t.value);
    t.style.setProperty("--val", `${((val - min) / (max - min)) * 100}%`);
  };

  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <Calculator size={13} />
            Quick ROI calculator
          </span>
          <h2 className="mt-4 h-section reveal" data-delay="100">
            Will FixLocal pay for itself?
          </h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            For most pros it does in one or two jobs. Drag the sliders to see roughly
            what FixLocal would do for your business — based on numbers from real
            providers.
          </p>
          <div className="mt-7 rounded-2xl bg-mint/60 border border-trust/15 p-5 reveal" data-delay="300">
            <div className="text-xs font-semibold uppercase tracking-wider text-trust-700">
              The math
            </div>
            <div className="mt-1 text-sm text-charcoal/80 leading-relaxed">
              FixLocal pays for itself the moment one extra job converts. Most pros
              recover the monthly cost in week 1.
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 reveal" data-delay="200">
          <div className="card p-6 lg:p-8">
            {/* Plan picker */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { k: "free", l: "Free" },
                { k: "starter", l: "Starter · R49" },
                { k: "pro", l: "Pro · R99" },
                { k: "featured", l: "Featured · R199" },
              ].map((p) => (
                <button
                  key={p.k}
                  onClick={() => setPlan(p.k)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full border transition ${
                    plan === p.k
                      ? "bg-charcoal text-white border-charcoal"
                      : "bg-white text-charcoal/70 border-soft hover:border-charcoal/30"
                  }`}
                >
                  {p.l}
                </button>
              ))}
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-6">
              <Slider
                label="Leads / month"
                value={leads}
                setValue={(v) => setLeads(v)}
                min={1}
                max={80}
                onInput={setVal}
                display={leads}
              />
              <Slider
                label="Conversion rate"
                value={conversion}
                setValue={(v) => setConversion(v)}
                min={5}
                max={80}
                onInput={setVal}
                display={`${conversion}%`}
              />
              <Slider
                label="Avg. job value"
                value={jobValue}
                setValue={(v) => setJobValue(v)}
                min={400}
                max={15000}
                step={100}
                onInput={setVal}
                display={`R${jobValue.toLocaleString()}`}
              />
            </div>

            <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-3">
              <ResultCell label="Jobs won" value={wonJobs} />
              <ResultCell
                label="Monthly revenue"
                value={`R${revenue.toLocaleString()}`}
                accent
              />
              <ResultCell label="FixLocal cost" value={`R${planCost}`} />
              <ResultCell
                label="Net to you"
                value={`R${Math.max(0, profit).toLocaleString()}`}
                big
              />
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Link to="/onboarding" className="btn-primary text-sm">
                Get started with {plan === "free" ? "Free" : `${plan.charAt(0).toUpperCase() + plan.slice(1)}`}
                <ArrowRight size={14} />
              </Link>
              <span className="text-[12px] text-charcoal/55">
                Cancel anytime · 0% commission
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, value, setValue, min, max, step = 1, display, onInput }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/55">
          {label}
        </div>
        <div className="font-display text-lg font-extrabold">{display}</div>
      </div>
      <input
        type="range"
        className="w-full"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          setValue(parseFloat(e.target.value));
          onInput?.(e);
        }}
        onInput={onInput}
        style={{ "--val": `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  );
}

function ResultCell({ label, value, accent, big }) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        big ? "bg-charcoal text-cream border-charcoal" : accent ? "bg-mint border-trust/15" : "bg-cream border-soft"
      }`}
    >
      <div
        className={`text-[10px] uppercase tracking-wider font-semibold ${
          big ? "text-cream/60" : "text-charcoal/55"
        }`}
      >
        {label}
      </div>
      <div className={`mt-1 font-display font-extrabold ${big ? "text-2xl" : "text-xl"}`}>
        {value}
      </div>
    </div>
  );
}

/* ===================== EXAMPLE PROFILE ===================== */

function ExampleProfile() {
  const p = providers[0];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <BadgeCheck size={13} />
            Your public profile
          </span>
          <h2 className="mt-4 h-section reveal" data-delay="100">
            A profile that makes small businesses look big.
          </h2>
          <p className="mt-4 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            Every FixLocal profile gives customers the info they actually want: who you
            are, what you do, where you work, what people say about you, and one tap to
            WhatsApp.
          </p>
          <ul className="mt-6 space-y-3 text-sm reveal" data-delay="300">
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
          <div className="mt-7 reveal" data-delay="300">
            <Link to={`/provider/${p.id}`} className="btn-ghost text-sm">
              See a live example profile
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 reveal" data-delay="200">
          <div className="grid sm:grid-cols-5 gap-5 items-start">
            <div className="sm:col-span-3 card overflow-hidden">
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
                  <span className="text-[12px] text-charcoal/50">
                    ({p.reviewCount} reviews)
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-cream border border-soft py-3">
                    <div className="font-display text-base font-bold">
                      {p.responseTime.replace("Replies in ~", "")}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-charcoal/50">
                      Response
                    </div>
                  </div>
                  <div className="rounded-xl bg-cream border border-soft py-3">
                    <div className="font-display text-base font-bold">{p.yearsActive}y</div>
                    <div className="text-[10px] uppercase tracking-wider text-charcoal/50">
                      Active
                    </div>
                  </div>
                  <div className="rounded-xl bg-cream border border-soft py-3">
                    <div className="font-display text-base font-bold">
                      {p.areasServed.length}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-charcoal/50">
                      Suburbs
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip-mint">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button className="btn-whatsapp text-sm">
                    <MessageCircle size={14} /> WhatsApp
                  </button>
                  <button className="btn-ghost text-sm">
                    <Phone size={14} /> Call
                  </button>
                </div>
              </div>
            </div>

            <div className="sm:col-span-2 flex justify-center">
              <PhoneMockup screen="profile" provider={p} scale={0.7} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== PRICING ===================== */

function Pricing() {
  const [annual, setAnnual] = useState(false);
  const plans = pricingPlans.map((p) => {
    if (p.price === "R0") return p;
    const num = parseInt(p.price.replace(/\D/g, ""), 10);
    const annualMonthly = Math.round(num * 0.8);
    return {
      ...p,
      price: annual ? `R${annualMonthly}` : `R${num}`,
      period: annual ? "per month, billed yearly" : "per month",
    };
  });
  return (
    <section id="pricing" className="section mt-24 lg:mt-32 scroll-mt-32">
      <div className="text-center max-w-3xl mx-auto reveal">
        <span className="eyebrow">
          <Wallet size={13} />
          Pricing
        </span>
        <h2 className="mt-4 h-section">Affordable plans. No commission. Cancel anytime.</h2>
        <p className="mt-4 text-charcoal/70">
          Start free. Upgrade when you're ready to take more work. Every plan keeps your
          reviews and contact details — we never hide them behind a paywall.
        </p>
        <div className="mt-7 inline-flex items-center gap-2 p-1.5 bg-white border border-soft rounded-full shadow-soft">
          <button
            onClick={() => setAnnual(false)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              !annual ? "bg-charcoal text-white" : "text-charcoal/65"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition inline-flex items-center gap-2 ${
              annual ? "bg-charcoal text-white" : "text-charcoal/65"
            }`}
          >
            Yearly
            <span className="text-[10px] font-bold rounded-full bg-amber text-charcoal px-1.5 py-0.5">
              -20%
            </span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {plans.map((p, i) => (
          <div key={p.name} className="reveal" data-delay={i * 100}>
            <PricingCard plan={p} />
          </div>
        ))}
      </div>

      <div className="mt-5 text-center text-xs text-charcoal/50">
        Prices in ZAR · VAT inclusive · No setup fees · POPIA compliant
      </div>
    </section>
  );
}

/* ===================== FEATURE COMPARISON ===================== */

function Comparison() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <Check size={13} />
          Compare every feature
        </span>
        <h2 className="mt-4 h-section">All the detail, in one table.</h2>
      </div>

      <div className="mt-8 card overflow-hidden reveal" data-delay="100">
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

/* ===================== SUCCESS STORIES ===================== */

function SuccessStories() {
  const stories = [
    {
      name: "Sipho Mthembu",
      business: "Mthembu Electrical Services",
      quote: "Took 7 months to fill my diary using WhatsApp groups. FixLocal did it in 3 weeks. Booked solid since.",
      revenue: "R148k",
      period: "last 90 days",
      color: "#111827",
      avatar: "Sipho Mthembu",
    },
    {
      name: "Megan Coetzee",
      business: "Ballito Appliance Care",
      quote: "I cancelled my Facebook ads. The leads from FixLocal are actual customers, not tyre-kickers comparing prices.",
      revenue: "R86k",
      period: "last 60 days",
      color: "#F6A623",
      avatar: "Megan Coetzee",
    },
    {
      name: "Devon Pillay",
      business: "Phoenix Gate Motors",
      quote: "Best R99 I spend each month. Half my install jobs now come straight off FixLocal. Verified badge changed everything.",
      revenue: "R212k",
      period: "last 120 days",
      color: "#127C56",
      avatar: "Devon Pillay",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <Award size={13} />
          Success stories
        </span>
        <h2 className="mt-4 h-section">Real SA tradesmen. Real jobs. Real revenue.</h2>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
        {stories.map((s, i) => (
          <div
            key={s.name}
            className="card p-7 flex flex-col h-full reveal"
            data-delay={(i + 1) * 100}
          >
            <Quote size={32} className="text-trust/30" />
            <p className="mt-3 text-base text-charcoal/85 leading-relaxed font-medium">
              "{s.quote}"
            </p>
            <div className="mt-5 pt-5 border-t border-soft flex items-center gap-3">
              <Avatar name={s.avatar} size={44} color={s.color} />
              <div>
                <div className="font-semibold text-sm">{s.name}</div>
                <div className="text-[11px] text-charcoal/55">{s.business}</div>
              </div>
            </div>
            <div className="mt-5 rounded-xl bg-mint border border-trust/15 p-3 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-trust-700 font-bold">
                  Booked via FixLocal
                </div>
                <div className="font-display text-xl font-extrabold">{s.revenue}</div>
              </div>
              <div className="text-[10px] text-trust-700 font-semibold">{s.period}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===================== FAQ ===================== */

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section mt-24 lg:mt-32 scroll-mt-32">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <span className="eyebrow">
            <Star size={13} />
            Common questions
          </span>
          <h2 className="mt-4 h-section">No fine print. Just clear answers.</h2>
          <p className="mt-3 text-charcoal/70">
            Still unsure? WhatsApp our team on{" "}
            <span className="font-semibold">+27 31 555 0100</span> — real humans,
            Durban-based.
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
                    <span className="font-display text-base sm:text-lg font-bold">
                      {f.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft transition shrink-0 ${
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

/* ===================== FINAL CTA ===================== */

function FinalCta() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative overflow-hidden rounded-3xl bg-charcoal text-white p-10 lg:p-20 text-center">
        <div className="absolute inset-0 bg-meshDark opacity-60" />
        <div className="absolute inset-0 dot-grid-light opacity-30" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber/25 blur-3xl" />
        <div className="relative max-w-3xl mx-auto">
          <span className="eyebrow-dark reveal">
            <Sparkles size={13} />
            Ready when you are
          </span>
          <h2 className="mt-5 font-display text-display-1 font-extrabold tracking-tight leading-[1.02] reveal" data-delay="100">
            Create your profile in <span className="text-gradient-amber">15 minutes.</span>
          </h2>
          <p className="mt-5 text-cream/85 leading-relaxed text-lg reveal" data-delay="200">
            Add your services, areas, photos and WhatsApp number. We'll verify you and
            start showing your profile to homeowners in your area within 24 hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 reveal" data-delay="300">
            <Link to="/onboarding" className="btn-amber btn-lg">
              Create my profile
              <ArrowRight size={16} />
            </Link>
            <Link to="/dashboard" className="btn-outline-light btn-lg">
              See dashboard demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

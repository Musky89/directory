import { Link } from "react-router-dom";
import {
  ShieldCheck,
  BadgeCheck,
  FileCheck,
  Camera,
  Star,
  Lock,
  UserCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  Phone,
  Sparkles,
  AlertCircle,
  Info,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import Counter from "../components/Counter.jsx";

export default function TrustPage() {
  return (
    <PageShell hero>
      <Hero />
      <ProcessVisual />
      <Certifications />
      <ReviewIntegrity />
      <DataAndPrivacy />
      <WhenThingsGoWrong />
      <Pillars />
      <FinalCta />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg grain -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-mint blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-amber-50 blur-3xl pointer-events-none" />

      <div className="section relative grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <span className="eyebrow reveal">
            <ShieldCheck size={13} />
            Trust & Safety
          </span>
          <h1 className="mt-6 font-display text-display-xl leading-[0.96] reveal" data-delay="100">
            <span className="text-gradient">Trust</span> isn't a tagline.
            <br />
            It's how we built this.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-charcoal/70 max-w-2xl leading-relaxed reveal" data-delay="200">
            Every provider on FixLocal is vetted before they can take a single lead. No
            pay-to-skip-the-check. No "we'll get to it later." Here's exactly what that
            means.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 reveal" data-delay="300">
            <Link to="/search" className="btn-primary">
              Browse verified pros
              <ArrowRight size={14} />
            </Link>
            <a href="#process" className="btn-ghost">
              See the process
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md reveal" data-delay="400">
            <div>
              <div className="font-display text-3xl font-extrabold tracking-tight">
                <Counter to={2480} suffix="+" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55 font-semibold mt-1">
                Verified pros
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold tracking-tight">
                <Counter to={4} suffix="-stage" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55 font-semibold mt-1">
                Verification
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold tracking-tight">
                <Counter to={48} suffix="h" />
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-charcoal/55 font-semibold mt-1">
                Dispute SLA
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 reveal" data-delay="200">
          <TrustSealLarge />
        </div>
      </div>
    </section>
  );
}

function TrustSealLarge() {
  return (
    <div className="relative mx-auto w-full max-w-sm aspect-square">
      <div className="absolute inset-0 bg-mesh blur-2xl opacity-70" />
      <div className="absolute inset-6 rounded-full border border-soft bg-white shadow-cardLg flex items-center justify-center">
        <div className="absolute inset-2 rounded-full border border-soft" />
        <div className="absolute inset-6 rounded-full border-2 border-dashed border-trust/20 animate-slowSpin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-trust text-white flex items-center justify-center shadow-glowLg">
            <ShieldCheck size={56} strokeWidth={2.2} />
          </div>
        </div>
        {/* Orbit chips */}
        {[
          { label: "PIRB", t: -8, l: 12, color: "bg-mint text-trust-700 border-trust/15" },
          { label: "ID", t: 18, l: 78, color: "bg-amber-50 text-amber-700 border-amber/30" },
          { label: "CIPC", t: 60, l: 88, color: "bg-white text-charcoal border-soft" },
          { label: "Wireman", t: 80, l: 10, color: "bg-charcoal text-cream border-charcoal" },
          { label: "SAQCC", t: 40, l: -4, color: "bg-mint text-trust-700 border-trust/15" },
        ].map((c) => (
          <span
            key={c.label}
            className={`absolute text-[10px] font-bold rounded-full px-2 py-1 border shadow-soft ${c.color}`}
            style={{ top: `${c.t}%`, left: `${c.l}%` }}
          >
            {c.label}
          </span>
        ))}
      </div>
      <div className="absolute bottom-0 inset-x-0 text-center">
        <div className="inline-flex items-center gap-2 bg-white border border-soft rounded-full px-4 py-2 shadow-soft">
          <BadgeCheck size={16} className="text-trust" />
          <span className="font-display font-bold">FixLocal Verified</span>
        </div>
      </div>
    </div>
  );
}

function ProcessVisual() {
  const stages = [
    {
      n: "01",
      title: "Identity",
      icon: UserCheck,
      body: "Government-issued ID + selfie match. Run against Home Affairs records.",
      time: "~2 hours",
    },
    {
      n: "02",
      title: "Business",
      icon: FileCheck,
      body: "Where applicable, registered company checked at CIPC. Sole traders accepted with proof of work.",
      time: "Same day",
    },
    {
      n: "03",
      title: "Trade certification",
      icon: Award,
      body: "PIRB (plumbing), Wireman's Licence (electrical), SAQCC (gas), MBSA (building) — confirmed with the issuing body.",
      time: "1–3 days",
    },
    {
      n: "04",
      title: "Address & references",
      icon: Camera,
      body: "Physical address verified. For Featured pros, FixLocal does a workshop visit + 2 reference calls.",
      time: "1 week",
    },
  ];
  return (
    <section id="process" className="section mt-16 lg:mt-24">
      <div className="text-center max-w-3xl mx-auto reveal">
        <span className="eyebrow">
          <ShieldCheck size={13} />
          The four-stage verification
        </span>
        <h2 className="mt-4 h-section">
          What every pro goes through{" "}
          <span className="italic font-serif text-trust-700">before</span> getting a lead.
        </h2>
        <p className="mt-4 text-charcoal/70">
          No shortcuts, no pay-to-skip. Each stage is signed off by a human on the
          FixLocal Trust team before a profile goes live.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-12 left-12 right-12 h-px bg-gradient-to-r from-transparent via-trust/30 to-transparent" />
        {stages.map((s, i) => (
          <div key={s.n} className="relative card p-6 reveal" data-delay={(i + 1) * 100}>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal text-amber shadow-soft">
                <s.icon size={22} strokeWidth={2.2} />
              </span>
              <div className="font-display text-3xl font-extrabold text-trust/15 tracking-tight">
                {s.n}
              </div>
            </div>
            <h3 className="mt-5 font-display text-lg font-bold leading-tight">{s.title}</h3>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{s.body}</p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-trust-700 bg-mint border border-trust/15 rounded-full px-2.5 py-1">
              <CheckCircle2 size={12} />
              Typically {s.time}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { name: "PIRB", full: "Plumbing Industry Registration Board", trades: "Plumbers, geyser installs" },
    { name: "Wireman", full: "Wireman's Licence (DoEL)", trades: "Electricians, CoC issuers" },
    { name: "SAQCC", full: "South African Qualification & Certification Committee", trades: "Gas, refrigeration & aircon" },
    { name: "MBSA", full: "Master Builders South Africa", trades: "Builders, contractors" },
    { name: "PSiRA", full: "Private Security Industry Regulatory Authority", trades: "Security install (gates, intercoms)" },
    { name: "Plascon-trained", full: "Plascon manufacturer-trained painters", trades: "Painters & decorators" },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <Award size={13} />
            Trade-specific credentials
          </span>
          <h2 className="mt-4 h-section reveal" data-delay="100">
            We verify the certifications that actually matter — by trade.
          </h2>
          <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            A handyman doesn't need a PIRB. A plumber selling a geyser swap absolutely
            does. We check the right credential for the right trade, and we show it on
            every profile.
          </p>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
          {certs.map((c, i) => (
            <div
              key={c.name}
              className="card p-5 flex items-start gap-3 reveal"
              data-delay={(i + 1) * 50}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700 shrink-0 font-display text-[11px] font-extrabold">
                {c.name}
              </span>
              <div>
                <div className="text-sm font-semibold">{c.full}</div>
                <div className="text-[12px] text-charcoal/55 mt-0.5">{c.trades}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewIntegrity() {
  const items = [
    { title: "Tied to a real enquiry", body: "You can only leave a review if you actually messaged the pro through FixLocal. No drive-by 1-stars from competitors." },
    { title: "Pro can publicly reply", body: "Every provider can respond once, publicly, to any review. The community sees both sides." },
    { title: "Disputes within 48h", body: "If a review breaks our policy, the pro flags it. A human on our Trust team makes the call within two business days." },
    { title: "No bought reviews", body: "Providers can ask happy customers to review via a WhatsApp invite. Paying for reviews — or scrubbing real ones — gets a provider permanently removed." },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative rounded-3xl bg-charcoal text-cream p-8 lg:p-14 overflow-hidden">
        <div className="absolute inset-0 bg-meshDark opacity-60" />
        <div className="absolute inset-0 dot-grid-light opacity-25" />
        <div className="relative grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="eyebrow-dark">
              <Star size={13} />
              Review integrity
            </span>
            <h2 className="mt-4 font-display text-display-2 font-extrabold tracking-tight leading-[1.08]">
              Reviews you can{" "}
              <span className="text-gradient-amber">actually trust.</span>
            </h2>
            <p className="mt-5 text-cream/75 leading-relaxed">
              The review system is the heart of FixLocal. We protect it like it is.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {items.map((it) => (
              <div key={it.title} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-amber shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">{it.title}</div>
                    <div className="text-sm text-cream/70 mt-1 leading-relaxed">{it.body}</div>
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

function DataAndPrivacy() {
  const items = [
    {
      icon: Lock,
      title: "POPIA compliant.",
      body: "We process your personal information lawfully, only for purposes you've agreed to, and we let you delete it at any time.",
    },
    {
      icon: Info,
      title: "We don't sell your data.",
      body: "Not to insurance companies, not to marketers, not to anyone. Period. Your enquiry goes to the pro you picked — and that's it.",
    },
    {
      icon: Phone,
      title: "Your number stays yours.",
      body: "We pre-fill the WhatsApp message but the pro only gets your number when you actually send it. You're always in control.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="max-w-3xl reveal">
        <span className="eyebrow">
          <Lock size={13} />
          Data & privacy
        </span>
        <h2 className="mt-4 h-section">
          Your info is yours.{" "}
          <span className="italic font-serif text-trust-700">Full stop.</span>
        </h2>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <div key={it.title} className="card p-6 reveal" data-delay={(i + 1) * 100}>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700">
              <it.icon size={20} strokeWidth={2.2} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhenThingsGoWrong() {
  const flow = [
    { step: "01", title: "Tap 'Report an issue'", body: "Inside the chat or on the provider's profile. Takes 30 seconds." },
    { step: "02", title: "A human reads it", body: "Our Durban-based Trust team triages every report — no bots." },
    { step: "03", title: "Pro is contacted", body: "We get the provider's side, in writing, within 24 hours." },
    { step: "04", title: "Decision within 48h", body: "Refund mediation, removal, warning, or no action — and you'll know why." },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="eyebrow reveal">
            <AlertCircle size={13} />
            When something goes wrong
          </span>
          <h2 className="mt-4 h-section reveal" data-delay="100">
            We don't run from a bad job. We fix it.
          </h2>
          <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
            No marketplace is perfect. What separates a good one is what happens when
            something doesn't go right. Here's our promise.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="card overflow-hidden divide-y divide-soft">
            {flow.map((f, i) => (
              <div
                key={f.step}
                className="p-5 lg:p-6 flex items-start gap-5 reveal"
                data-delay={(i + 1) * 100}
              >
                <div className="font-display text-3xl font-extrabold text-trust/30 tracking-tight w-12 shrink-0">
                  {f.step}
                </div>
                <div className="flex-1">
                  <div className="font-display text-lg font-bold">{f.title}</div>
                  <div className="text-sm text-charcoal/70 mt-1 leading-relaxed">
                    {f.body}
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

function Pillars() {
  const pillars = [
    { v: "100%", label: "Profiles verified before going live" },
    { v: "0%", label: "Commission taken on any job" },
    { v: "48h", label: "Maximum dispute resolution time" },
    { v: "0", label: "Reviews bought or removed for payment" },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="rounded-3xl bg-charcoal text-cream overflow-hidden relative">
        <div className="absolute inset-0 bg-meshDark opacity-60" />
        <div className="relative grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-cream/10">
          {pillars.map((p, i) => (
            <div key={p.label} className="p-6 lg:p-8 text-center reveal" data-delay={(i + 1) * 100}>
              <div className="font-display text-3xl lg:text-5xl font-extrabold tracking-tight">
                {p.v}
              </div>
              <div className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-cream/60 font-semibold">
                {p.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="text-center max-w-3xl mx-auto reveal">
        <span className="eyebrow">
          <Sparkles size={13} />
          Ready to find someone you can trust?
        </span>
        <h2 className="mt-4 h-section">
          Trust is in the details. Try them yourself.
        </h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/search" className="btn-primary btn-lg">
            Find a verified pro
            <ArrowRight size={16} />
          </Link>
          <Link to="/quote" className="btn-ghost btn-lg">
            Get a free quote
          </Link>
        </div>
      </div>
    </section>
  );
}

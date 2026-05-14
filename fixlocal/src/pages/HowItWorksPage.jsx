import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  MessageCircle,
  Star,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  BadgeCheck,
  PlayCircle,
  Phone,
  Eye,
  Heart,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";
import { providers } from "../data/mockData.js";

export default function HowItWorksPage() {
  return (
    <PageShell hero>
      <Hero />
      <Journey />
      <BehindTheScenes />
      <FinalCta />
    </PageShell>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg grain -mt-16 lg:-mt-20 pt-24 lg:pt-32 pb-12">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="section relative text-center max-w-3xl mx-auto">
        <span className="eyebrow reveal">
          <PlayCircle size={13} />
          How FixLocal works
        </span>
        <h1 className="mt-6 font-display text-display-1 font-extrabold tracking-tight leading-[1.02] reveal" data-delay="100">
          From <span className="italic font-serif text-trust-700">"uh oh"</span> to{" "}
          <span className="text-gradient">"they're on their way."</span>
        </h1>
        <p className="mt-5 text-lg text-charcoal/70 leading-relaxed reveal" data-delay="200">
          Six little steps, one trusted pro at the end of them. Here's exactly what
          happens when you use FixLocal.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 reveal" data-delay="300">
          <Link to="/search" className="btn-primary">
            Try it now
            <ArrowRight size={14} />
          </Link>
          <Link to="/quote" className="btn-ghost">
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    {
      n: "01",
      icon: Search,
      eyebrow: "The search",
      title: "Tell us what's broken & where.",
      body: "Type the service and your suburb — that's it. We'll match you with verified pros within a 10km radius. No accounts, no friction.",
      bullets: [
        "Suburb-level precision (not generic city lists)",
        "Map + list view side-by-side",
        "Live availability indicators",
      ],
      screen: "search",
    },
    {
      n: "02",
      icon: Filter,
      eyebrow: "The shortlist",
      title: "Filter to who actually fits the job.",
      body: "Verified-only, emergency-available, 4.5+ rating, fast response. FixLocal filters are designed around what actually matters — not what's easy to filter.",
      bullets: [
        "Verified, emergency, rating, response time",
        "Sort by rating, reviews or fastest response",
        "Save providers to a personal shortlist",
      ],
      screen: "results",
    },
    {
      n: "03",
      icon: Eye,
      eyebrow: "The profile",
      title: "See real proof, not marketing fluff.",
      body: "Every profile shows trade certifications, real reviews, response time, recent jobs and areas served. No stock photos. No fake testimonials.",
      bullets: [
        "Verification details: ID, address, trade cert",
        "Photo gallery of actual completed jobs",
        "Reviews tied to real WhatsApp enquiries",
      ],
      screen: "profile",
    },
    {
      n: "04",
      icon: MessageCircle,
      eyebrow: "The conversation",
      title: "WhatsApp the pro in one tap.",
      body: "FixLocal pre-fills your first message with the right context — your suburb, what's broken, ideally when. You're chatting with the actual tradesman within seconds.",
      bullets: [
        "Pre-filled WhatsApp intro, edit before sending",
        "Smart-quote cards arrive inline in chat",
        "All chats stay in your normal WhatsApp",
      ],
      screen: "chat",
    },
    {
      n: "05",
      icon: CheckCircle2,
      eyebrow: "The job",
      title: "Get the work done.",
      body: "Pro arrives, does the job, sends you the invoice. You pay them directly — no FixLocal in the middle, no commission, no fees. Just like booking the plumber your aunt recommended.",
      bullets: [
        "Direct payment to the pro — your choice of method",
        "PIRB / Wireman / SAQCC certificates handled",
        "Insurance details on every profile if needed",
      ],
      screen: "profile",
    },
    {
      n: "06",
      icon: Star,
      eyebrow: "The review",
      title: "Help the next person make a good call.",
      body: "When the job's done, FixLocal nudges you on WhatsApp to leave a quick review. It takes 20 seconds and helps the next person in your suburb avoid the gamble.",
      bullets: [
        "Verified reviews only (tied to real enquiries)",
        "Pros can reply publicly to feedback",
        "Disputed reviews handled within 48 hours",
      ],
      screen: "chat",
    },
  ];

  return (
    <section className="section mt-16 lg:mt-24 space-y-24 lg:space-y-32">
      {steps.map((s, i) => {
        const reverse = i % 2 === 1;
        return (
          <div
            key={s.n}
            className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div
              className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""} reveal`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-amber">
                  <s.icon size={20} strokeWidth={2.2} />
                </span>
                <div className="font-display text-xl font-extrabold text-charcoal/30">
                  {s.n} / 06
                </div>
              </div>
              <span className="mt-5 inline-flex eyebrow">
                <Sparkles size={13} />
                {s.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-display-2 font-extrabold tracking-tight leading-[1.05] max-w-xl">
                {s.title}
              </h2>
              <p className="mt-5 text-charcoal/70 leading-relaxed max-w-xl text-lg">
                {s.body}
              </p>
              <ul className="mt-6 space-y-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-trust text-white">
                      <CheckCircle2 size={12} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`lg:col-span-5 flex justify-center ${
                reverse ? "lg:order-1" : ""
              } reveal`}
              data-delay="200"
            >
              <div className="relative">
                <PhoneMockup
                  screen={s.screen}
                  provider={providers[0]}
                  scale={0.85}
                />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

function BehindTheScenes() {
  const cards = [
    {
      icon: ShieldCheck,
      title: "How we rank pros",
      body: "We blend verification status, rating, review volume, response speed, completion rate and recency. No paid placement in core results. Featured slots are clearly labelled.",
    },
    {
      icon: BadgeCheck,
      title: "What 'Verified' means",
      body: "ID matched against the Department of Home Affairs, business registration checked at CIPC, physical address confirmed, and trade certifications validated with the issuing body.",
    },
    {
      icon: Heart,
      title: "What we don't do",
      body: "We don't sell your data, share it with insurance companies, send the same lead to 5 competitors, or take a cut of your job. We exist to make the connection, not own it.",
    },
    {
      icon: Phone,
      title: "When something goes wrong",
      body: "Report it inside FixLocal and our Durban-based team handles it. No-shows, disputes and quality concerns get a human response within one business day.",
    },
  ];
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative rounded-3xl bg-cream-200/70 border border-soft p-8 lg:p-14 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="relative grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="eyebrow reveal">
              <ShieldCheck size={13} />
              Behind the scenes
            </span>
            <h2 className="mt-4 h-section reveal" data-delay="100">
              The bits we obsess over so you don't have to.
            </h2>
            <p className="mt-5 text-charcoal/70 leading-relaxed reveal" data-delay="200">
              FixLocal is built for trust first, growth second. Here's a peek at what
              that actually looks like.
            </p>
            <div className="mt-7 reveal" data-delay="300">
              <Link to="/trust" className="btn-dark text-sm">
                Full Trust & Safety detail
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {cards.map((c, i) => (
              <div key={c.title} className="card p-6 reveal" data-delay={(i + 1) * 100}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-trust-700">
                  <c.icon size={20} strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section mt-24 lg:mt-32">
      <div className="relative overflow-hidden rounded-3xl bg-trust text-white p-10 lg:p-20 text-center">
        <div className="absolute inset-0 dot-grid-light opacity-20" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber/30 blur-3xl" />
        <div className="relative max-w-3xl mx-auto">
          <h2 className="font-display text-display-1 font-extrabold tracking-tight leading-[1.02]">
            That's it. <span className="text-gradient-amber">Try it for yourself.</span>
          </h2>
          <p className="mt-5 text-white/85 leading-relaxed text-lg">
            Find a trusted pro for whatever's broken — in less time than it took to read
            this page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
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

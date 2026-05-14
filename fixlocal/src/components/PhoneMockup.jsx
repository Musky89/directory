import {
  Search,
  Star,
  MapPin,
  BadgeCheck,
  MessageCircle,
  Phone,
  ChevronLeft,
  Camera,
  Mic,
  Smile,
  Send,
  ArrowUpRight,
} from "lucide-react";

/* ----------------------------------------------------------------
 * PhoneMockup
 * A premium, realistic phone-frame mock used in hero sections.
 * Variants render different "screens" of the FixLocal app.
 * ---------------------------------------------------------------- */

export default function PhoneMockup({
  screen = "chat",
  provider,
  className = "",
  scale = 1,
}) {
  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{
        width: `${320 * scale}px`,
        height: `${640 * scale}px`,
      }}
    >
      {/* Halo */}
      <div className="absolute -inset-10 bg-mesh blur-2xl opacity-80 pointer-events-none" />
      {/* Body */}
      <div className="relative h-full w-full rounded-[44px] bg-charcoal p-2 shadow-phone overflow-hidden">
        <div className="absolute inset-0 rounded-[44px] ring-1 ring-white/10 pointer-events-none" />
        {/* Screen */}
        <div className="relative h-full w-full rounded-[36px] overflow-hidden bg-cream">
          {/* Notch */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 h-6 w-28 bg-charcoal rounded-b-2xl" />
          {/* Status bar */}
          <div className="absolute top-0 inset-x-0 z-20 h-9 px-6 pt-2 flex items-center justify-between text-[10px] font-semibold text-charcoal">
            <span className="num">9:41</span>
            <div className="flex items-center gap-1">
              <SignalIcon />
              <WifiIcon />
              <BatteryIcon />
            </div>
          </div>
          {/* Screen content */}
          <div className="absolute inset-0 pt-9">
            {screen === "chat" && <ChatScreen provider={provider} />}
            {screen === "search" && <SearchScreen />}
            {screen === "profile" && <ProfileScreen provider={provider} />}
            {screen === "results" && <ResultsScreen />}
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-30 h-1 w-28 rounded-full bg-charcoal/80" />
        </div>
      </div>
    </div>
  );
}

function SignalIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
      <rect x="0" y="6" width="2" height="4" rx="0.5" />
      <rect x="4" y="4" width="2" height="6" rx="0.5" />
      <rect x="8" y="2" width="2" height="8" rx="0.5" />
      <rect x="12" y="0" width="2" height="10" rx="0.5" />
    </svg>
  );
}
function WifiIcon() {
  return (
    <svg width="12" height="10" viewBox="0 0 12 10" fill="currentColor">
      <path d="M6 8.5a.9.9 0 100-1.8.9.9 0 000 1.8z" />
      <path d="M2.2 4.7a6 6 0 017.6 0l-1 1a4.7 4.7 0 00-5.6 0l-1-1z" />
      <path d="M0 2.5a9.5 9.5 0 0112 0l-1 1.1a8 8 0 00-10 0L0 2.5z" />
    </svg>
  );
}
function BatteryIcon() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
      <rect x="0.5" y="0.5" width="18" height="9" rx="2.5" stroke="currentColor" />
      <rect x="2" y="2" width="13" height="6" rx="1" fill="currentColor" />
      <rect x="20" y="3.5" width="1.5" height="3" rx="0.5" fill="currentColor" />
    </svg>
  );
}

/* ----------------- WhatsApp-style chat ----------------- */

function ChatScreen({ provider }) {
  const p = provider || {
    name: "Durban North Plumbing Co.",
    category: "Plumbers",
    rating: 4.9,
    coverColor: "#127C56",
  };
  return (
    <div className="h-full flex flex-col bg-[#ECE5DD]">
      {/* Chat header */}
      <div className="bg-[#075E54] text-white px-3 py-2.5 flex items-center gap-2.5">
        <ChevronLeft size={18} />
        <div
          className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{ background: p.coverColor || "#127C56" }}
        >
          DN
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold truncate flex items-center gap-1">
            {p.name.split(" ").slice(0, 3).join(" ")}
            <BadgeCheck size={12} className="text-amber" />
          </div>
          <div className="text-[10px] text-white/70 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            online · via FixLocal
          </div>
        </div>
        <Phone size={16} />
      </div>

      {/* Date pill */}
      <div className="text-center mt-2.5">
        <span className="inline-block bg-white/80 text-[10px] text-charcoal/70 px-2 py-0.5 rounded-md">
          Today
        </span>
      </div>

      <div className="flex-1 overflow-hidden px-3 py-2 flex flex-col gap-1.5">
        {/* Customer bubble */}
        <Bubble side="right">
          Hi, my geyser just burst — water everywhere 😩 are you available now?
          <BubbleMeta time="14:32" read />
        </Bubble>

        {/* Provider bubble */}
        <Bubble side="left">
          Sharp Sarah, sorry to hear that. Where in Durban North are you? I can have someone there in 30 min.
          <BubbleMeta time="14:33" />
        </Bubble>

        <Bubble side="right">
          La Lucia Ridge. It's a 150L Kwikot, about 6 years old.
          <BubbleMeta time="14:33" read />
        </Bubble>

        <Bubble side="left">
          Got it. Likely needs full replacement at that age. R6,200 supplied & fitted, PIRB certificate included. On my way 🚐
          <BubbleMeta time="14:34" />
        </Bubble>

        {/* Inline FixLocal smart-card */}
        <div className="self-start max-w-[78%] bg-white rounded-xl rounded-tl-sm shadow-sm border border-black/5 p-2.5 mt-0.5">
          <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-trust-700">
            <BadgeCheck size={10} /> FixLocal verified quote
          </div>
          <div className="mt-1 text-[11px] font-semibold">
            Geyser replacement — 150L
          </div>
          <div className="text-[10px] text-charcoal/60">
            R6,200 incl. PIRB cert · 12mo warranty
          </div>
          <div className="mt-2 flex gap-1.5">
            <button className="text-[10px] font-bold bg-trust text-white rounded-md px-2 py-1">
              Accept
            </button>
            <button className="text-[10px] font-semibold border border-soft text-charcoal/70 rounded-md px-2 py-1">
              Decline
            </button>
          </div>
        </div>

        {/* Typing */}
        <div className="self-start bg-white rounded-xl rounded-tl-sm shadow-sm px-2.5 py-1.5 flex items-center gap-1 mt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-charcoal/30 animate-typing" />
          <span
            className="h-1.5 w-1.5 rounded-full bg-charcoal/30 animate-typing"
            style={{ animationDelay: "0.15s" }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full bg-charcoal/30 animate-typing"
            style={{ animationDelay: "0.3s" }}
          />
        </div>
      </div>

      {/* Input */}
      <div className="px-2 pb-3 pt-1.5 flex items-center gap-1.5">
        <div className="flex-1 bg-white rounded-full px-3 py-2 flex items-center gap-2 shadow-sm">
          <Smile size={14} className="text-charcoal/40" />
          <span className="text-[11px] text-charcoal/40">Message</span>
          <div className="ml-auto flex items-center gap-2 text-charcoal/40">
            <Camera size={13} />
            <Mic size={13} />
          </div>
        </div>
        <div className="h-9 w-9 rounded-full bg-[#075E54] text-white flex items-center justify-center">
          <Send size={14} />
        </div>
      </div>
    </div>
  );
}

function Bubble({ side = "left", children }) {
  const isRight = side === "right";
  return (
    <div
      className={`max-w-[78%] ${isRight ? "self-end" : "self-start"} px-2.5 py-1.5 rounded-xl shadow-sm text-[12px] leading-snug ${
        isRight
          ? "bg-[#DCF8C6] rounded-tr-sm text-charcoal"
          : "bg-white rounded-tl-sm text-charcoal"
      }`}
    >
      {children}
    </div>
  );
}

function BubbleMeta({ time, read }) {
  return (
    <span className="ml-1.5 inline-flex items-center gap-0.5 text-[9px] text-charcoal/45 align-bottom">
      {time}
      {read && (
        <svg width="14" height="9" viewBox="0 0 14 9" fill="none" className="ml-0.5">
          <path
            d="M1 4.5l2.5 2.5L8.5 2"
            stroke="#34B7F1"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 4.5l2.5 2.5L12.5 2"
            stroke="#34B7F1"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

/* ----------------- Search screen ----------------- */

function SearchScreen() {
  return (
    <div className="h-full bg-cream px-4 pt-2">
      <div className="text-[10px] uppercase tracking-wider text-charcoal/50 font-bold">
        Hi Sarah 👋
      </div>
      <div className="font-display text-[20px] font-extrabold leading-tight mt-0.5">
        What needs fixing today?
      </div>
      <div className="mt-3 bg-white rounded-2xl border border-soft shadow-card p-2">
        <div className="flex items-center gap-2 px-2 py-2 border-b border-soft">
          <Search size={14} className="text-charcoal/40" />
          <input
            readOnly
            value="Plumber"
            className="text-[12px] font-medium flex-1 bg-transparent outline-none"
          />
        </div>
        <div className="flex items-center gap-2 px-2 py-2">
          <MapPin size={14} className="text-charcoal/40" />
          <input
            readOnly
            value="Durban North"
            className="text-[12px] font-medium flex-1 bg-transparent outline-none"
          />
        </div>
        <button className="w-full mt-1.5 bg-trust text-white text-[12px] font-semibold py-2 rounded-xl">
          Find a Pro
        </button>
      </div>
      <div className="mt-3 text-[10px] uppercase tracking-wider text-charcoal/50 font-bold">
        Popular
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
        {["Plumber", "Electrician", "Handyman", "Aircon", "Painter", "Roofer"].map(
          (c) => (
            <div
              key={c}
              className="bg-white border border-soft rounded-xl py-2 text-[10px] font-semibold text-center"
            >
              {c}
            </div>
          )
        )}
      </div>
      <div className="mt-3 rounded-xl bg-mint border border-trust/15 p-2.5">
        <div className="text-[9px] uppercase tracking-wider text-trust-700 font-bold">
          Need it now?
        </div>
        <div className="text-[11px] font-semibold mt-0.5">
          12 emergency pros are online in your area
        </div>
      </div>
    </div>
  );
}

/* ----------------- Results screen ----------------- */

function ResultsScreen() {
  const items = [
    { n: "Durban North Plumbing Co.", a: "0.6km · Durban North", r: 4.9, c: 184, color: "#127C56" },
    { n: "Mthembu Electrical", a: "1.2km · Pinetown", r: 4.8, c: 142, color: "#111827" },
    { n: "Coastline Roof Repairs", a: "2.4km · Umhlanga", r: 4.8, c: 118, color: "#0B5739" },
  ];
  return (
    <div className="h-full bg-cream flex flex-col">
      <div className="px-3 pt-2 pb-2 border-b border-soft bg-white">
        <div className="flex items-center gap-2 bg-cream rounded-full px-3 py-1.5 border border-soft">
          <Search size={12} className="text-charcoal/40" />
          <span className="text-[11px] font-semibold">Plumbers · Durban North</span>
          <span className="ml-auto text-[9px] font-bold text-trust-700">42</span>
        </div>
      </div>
      <div className="px-3 mt-2 flex gap-1.5 overflow-hidden">
        {["Verified", "Emergency", "★ 4.5+", "Open now"].map((t) => (
          <span
            key={t}
            className={`text-[9px] font-bold px-2 py-1 rounded-full border whitespace-nowrap ${
              t === "Verified"
                ? "bg-trust text-white border-trust"
                : "bg-white border-soft text-charcoal/70"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="px-3 mt-2 flex-1 overflow-hidden flex flex-col gap-1.5">
        {items.map((it) => (
          <div
            key={it.n}
            className="bg-white border border-soft rounded-xl p-2 flex items-center gap-2"
          >
            <div
              className="h-9 w-9 rounded-lg flex items-center justify-center text-white text-[10px] font-bold"
              style={{ background: it.color }}
            >
              {it.n.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold truncate flex items-center gap-1">
                {it.n}
                <BadgeCheck size={9} className="text-trust" />
              </div>
              <div className="text-[9px] text-charcoal/60 flex items-center gap-1.5">
                <Star size={8} className="text-amber" fill="currentColor" strokeWidth={0} />
                {it.r} ({it.c}) · {it.a}
              </div>
            </div>
            <div className="h-7 w-7 rounded-full bg-[#25D366] text-white flex items-center justify-center">
              <MessageCircle size={12} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------- Profile screen ----------------- */

function ProfileScreen({ provider }) {
  const p = provider || {
    name: "Durban North Plumbing Co.",
    category: "Plumbers",
    area: "Durban North",
    rating: 4.9,
    reviewCount: 184,
    responseTime: "Replies in ~12 min",
    coverColor: "#127C56",
  };
  return (
    <div className="h-full bg-cream flex flex-col">
      <div
        className="relative h-24 px-3 pt-2"
        style={{ background: p.coverColor }}
      >
        <div className="absolute inset-0 dot-grid-light opacity-50" />
        <div className="relative flex items-center justify-between text-white">
          <ChevronLeft size={16} />
          <ArrowUpRight size={14} />
        </div>
      </div>
      <div className="px-3 -mt-7 relative">
        <div
          className="h-14 w-14 rounded-2xl text-white flex items-center justify-center font-bold text-sm border-4 border-cream"
          style={{ background: p.coverColor }}
        >
          DN
        </div>
      </div>
      <div className="px-3 mt-2 flex-1 overflow-hidden">
        <div className="flex items-center gap-1.5">
          <div className="text-[13px] font-bold">{p.name}</div>
          <BadgeCheck size={12} className="text-trust" />
        </div>
        <div className="text-[10px] text-charcoal/60">
          {p.category} · {p.area}
        </div>
        <div className="mt-1 flex items-center gap-1">
          <Star size={10} className="text-amber" fill="currentColor" strokeWidth={0} />
          <span className="text-[11px] font-bold">{p.rating}</span>
          <span className="text-[10px] text-charcoal/50">({p.reviewCount})</span>
          <span className="text-[10px] text-charcoal/50">· {p.responseTime}</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="text-[9px] font-bold bg-mint border border-trust/15 text-trust-700 px-1.5 py-0.5 rounded-full">
            PIRB
          </span>
          <span className="text-[9px] font-bold bg-amber-50 border border-amber/30 text-amber-700 px-1.5 py-0.5 rounded-full">
            ⚡ 24/7
          </span>
          <span className="text-[9px] font-bold bg-white border border-soft px-1.5 py-0.5 rounded-full">
            Insured
          </span>
        </div>
        <div className="mt-2.5 text-[10px] text-charcoal/70 leading-snug line-clamp-3">
          Family-run plumbing team handling burst pipes, geyser swaps and blocked drains across the Durban North coast.
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["#0B5739", "#127C56", "#F6A623"].map((c) => (
            <div key={c} className="aspect-square rounded-lg" style={{ background: c }}>
              <div className="h-full w-full dot-grid-light opacity-40 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
      <div className="px-3 pb-3 pt-2 flex gap-1.5 border-t border-soft bg-white">
        <button className="flex-1 bg-[#25D366] text-white rounded-full py-2 text-[11px] font-bold flex items-center justify-center gap-1">
          <MessageCircle size={12} /> WhatsApp
        </button>
        <button className="bg-white border border-soft rounded-full px-2.5 py-2 text-[11px] font-semibold flex items-center justify-center gap-1">
          <Phone size={12} />
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  MessageCircle,
  Phone,
  Star,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  Settings,
  Pencil,
  Camera,
  ShieldCheck,
  CheckCircle2,
  Circle,
  ChevronRight,
  Bell,
  Inbox,
  BarChart3,
  Wallet,
  Calendar,
  PlusCircle,
  Search,
  ArrowRight,
  Send,
  Filter,
  Download,
  ExternalLink,
  MapPin,
  Receipt,
  LineChart,
  CreditCard,
  Plus,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import DashboardMetric from "../components/DashboardMetric.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import Stars from "../components/Stars.jsx";
import Avatar from "../components/Avatar.jsx";
import {
  providers,
  dashboardMetrics as m,
  dashboardLeads,
} from "../data/mockData.js";

const TABS = [
  { key: "overview", label: "Overview", icon: BarChart3 },
  { key: "inbox", label: "Inbox", icon: Inbox, badge: "5" },
  { key: "profile", label: "Profile", icon: Pencil },
  { key: "reviews", label: "Reviews", icon: Star },
  { key: "analytics", label: "Analytics", icon: LineChart },
  { key: "billing", label: "Billing", icon: Wallet },
];

export default function DashboardPage() {
  const provider = providers[0];
  const [tab, setTab] = useState("overview");

  return (
    <PageShell>
      <div className="section pt-6 pb-2">
        <div className="text-xs text-charcoal/50 flex items-center gap-1.5">
          <Link to="/" className="hover:text-charcoal">FixLocal</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal/80">Provider dashboard</span>
          <ChevronRight size={12} />
          <span className="text-charcoal capitalize font-medium">{tab}</span>
        </div>
      </div>

      <div className="section py-6 grid xl:grid-cols-[260px_1fr] gap-8">
        <Sidebar provider={provider} tab={tab} setTab={setTab} />
        <div className="space-y-8 min-w-0">
          <TopBar provider={provider} tab={tab} />
          {tab === "overview" && <OverviewTab provider={provider} setTab={setTab} />}
          {tab === "inbox" && <InboxTab />}
          {tab === "profile" && <ProfileTab provider={provider} />}
          {tab === "reviews" && <ReviewsTab provider={provider} />}
          {tab === "analytics" && <AnalyticsTab />}
          {tab === "billing" && <BillingTab />}
        </div>
      </div>
    </PageShell>
  );
}

/* ===================== SIDEBAR ===================== */

function Sidebar({ provider, tab, setTab }) {
  return (
    <aside className="hidden xl:block">
      <div className="card p-4 sticky top-24">
        <div className="flex items-center gap-3 p-2">
          <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
            <ProviderCover provider={provider} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate">{provider.name}</div>
            <div className="text-[11px] text-charcoal/50 truncate">{provider.area}</div>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-mint border border-trust/15 px-3 py-2 inline-flex items-center gap-2 text-xs font-semibold text-trust-700">
          <ShieldCheck size={13} />
          Verified · Pro plan
        </div>

        <nav className="mt-5 flex flex-col gap-1">
          {TABS.map((it) => {
            const active = tab === it.key;
            return (
              <button
                key={it.key}
                onClick={() => setTab(it.key)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${
                  active ? "bg-charcoal text-white" : "text-charcoal/75 hover:bg-cream"
                }`}
              >
                <it.icon size={16} />
                <span className="flex-1 text-left font-medium">{it.label}</span>
                {it.badge && (
                  <span className="text-[10px] font-bold rounded-full px-2 py-0.5 bg-amber text-charcoal">
                    {it.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-5 pt-5 border-t border-soft">
          <div className="text-[11px] uppercase tracking-wider text-charcoal/50 font-semibold">
            Need help?
          </div>
          <a
            href="#"
            className="mt-2 inline-flex items-center gap-2 text-sm text-trust-700 font-semibold"
          >
            <MessageCircle size={14} />
            Chat to FixLocal
          </a>
        </div>
      </div>
    </aside>
  );
}

/* ===================== TOP BAR ===================== */

function TopBar({ provider, tab }) {
  const titles = {
    overview: "Welcome back",
    inbox: "Lead inbox",
    profile: "Edit your profile",
    reviews: "Reviews & responses",
    analytics: "Analytics",
    billing: "Billing & plan",
  };
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/50">
          {titles[tab]}
        </div>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
          {tab === "overview"
            ? `${provider.name.split(" ")[0]} dashboard`
            : titles[tab]}
        </h1>
        {tab === "overview" && (
          <div className="text-sm text-charcoal/60 mt-1">
            Here's how your profile is performing in the last 30 days.
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button className="btn-ghost text-sm">
          <Bell size={16} />
          <span>Alerts</span>
          <span className="ml-1 inline-flex items-center justify-center h-5 min-w-[1.25rem] rounded-full bg-amber text-charcoal text-[10px] font-bold px-1">
            3
          </span>
        </button>
        <Link to={`/provider/${provider.id}`} className="btn-dark text-sm">
          <Eye size={16} />
          View public profile
        </Link>
      </div>
    </div>
  );
}

/* ===================== OVERVIEW TAB ===================== */

function OverviewTab({ provider, setTab }) {
  return (
    <>
      <ProfileCompletion />
      <MetricsGrid />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <LeadsTable preview onOpenInbox={() => setTab("inbox")} />
          <PerformanceChart />
          <CategoryBreakdown />
        </div>
        <div className="space-y-6">
          <UpgradePrompt />
          <ProfileSections />
          <ReviewsSummary provider={provider} />
        </div>
      </div>
    </>
  );
}

function ProfileCompletion() {
  const pct = m.profileCompletion;
  const steps = [
    { label: "Add business basics", done: true },
    { label: "Upload ID & trade certificate", done: true },
    { label: "Add 3+ services", done: true },
    { label: "Upload at least 5 photos", done: true },
    { label: "Verify physical address", done: false },
    { label: "Invite 3 customers to review", done: false },
  ];
  return (
    <div className="card p-6 lg:p-7 overflow-hidden relative">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-mint blur-2xl opacity-70" />
      <div className="relative grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-trust-700">
            Profile strength
          </div>
          <div className="mt-1 flex items-end gap-2">
            <div className="font-display text-4xl font-extrabold num">{pct}%</div>
            <div className="text-sm text-charcoal/60 mb-1">complete</div>
          </div>
          <div className="mt-4 h-2.5 w-full rounded-full bg-cream border border-soft overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-trust to-trust-600 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-charcoal/70">
            Complete your profile to rank higher in search and unlock review invites.
          </p>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-2">
          {steps.map((s) => (
            <div
              key={s.label}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                s.done ? "bg-mint/50 border-trust/15" : "bg-white border-soft"
              }`}
            >
              {s.done ? (
                <CheckCircle2 size={16} className="text-trust shrink-0" />
              ) : (
                <Circle size={16} className="text-charcoal/30 shrink-0" />
              )}
              <span
                className={
                  s.done
                    ? "text-charcoal/70 line-through decoration-trust/40"
                    : "font-medium"
                }
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricsGrid() {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-bold">Performance</h2>
        <span className="text-xs text-charcoal/50">Last 30 days</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardMetric
          label="Profile views"
          value={m.views.value.toLocaleString()}
          delta={m.views.delta}
          period={m.views.period}
          icon={Eye}
          accent="trust"
        />
        <DashboardMetric
          label="Leads"
          value={m.leads.value}
          delta={m.leads.delta}
          period={m.leads.period}
          icon={Inbox}
          accent="trust"
        />
        <DashboardMetric
          label="WhatsApp clicks"
          value={m.whatsappClicks.value}
          delta={m.whatsappClicks.delta}
          period={m.whatsappClicks.period}
          icon={MessageCircle}
          accent="amber"
        />
        <DashboardMetric
          label="Call clicks"
          value={m.callClicks.value}
          delta={m.callClicks.delta}
          period={m.callClicks.period}
          icon={Phone}
          accent="dark"
        />
      </div>
    </div>
  );
}

function LeadsTable({ preview = false, onOpenInbox }) {
  const list = preview ? dashboardLeads.slice(0, 4) : dashboardLeads;
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-bold">Recent leads</h2>
          <div className="text-xs text-charcoal/50">From WhatsApp, calls and quote forms</div>
        </div>
        {preview && (
          <button onClick={onOpenInbox} className="btn-ghost text-xs">
            Open inbox
            <ArrowRight size={12} />
          </button>
        )}
      </div>
      <div className="overflow-x-auto -mx-5 lg:-mx-6 px-5 lg:px-6">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-charcoal/50">
              <th className="pb-3 font-semibold">Customer</th>
              <th className="pb-3 font-semibold">Job</th>
              <th className="pb-3 font-semibold">Channel</th>
              <th className="pb-3 font-semibold">When</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-soft">
            {list.map((l) => (
              <tr key={l.id} className="text-sm">
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={l.name} size={36} />
                    <div>
                      <div className="font-semibold">{l.name}</div>
                      <div className="text-[11px] text-charcoal/50">{l.suburb}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-charcoal/80">{l.job}</td>
                <td className="py-3">
                  <span
                    className={`chip ${
                      l.channel === "WhatsApp" ? "chip-mint" : l.channel === "Call" ? "chip-amber" : ""
                    }`}
                  >
                    {l.channel}
                  </span>
                </td>
                <td className="py-3 text-charcoal/60 text-xs">{l.time}</td>
                <td className="py-3">
                  <StatusPill status={l.status} />
                </td>
                <td className="py-3 text-right">
                  <button className="inline-flex items-center gap-1 text-xs font-semibold text-trust-700 hover:text-trust">
                    Open <ArrowUpRight size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    New: "bg-amber-50 text-amber-700 border-amber/30",
    Replied: "bg-mint text-trust-700 border-trust/20",
    Quoted: "bg-white text-charcoal/70 border-soft",
    Booked: "bg-charcoal text-white border-charcoal",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${map[status] || map.New}`}
    >
      {status}
    </span>
  );
}

function PerformanceChart() {
  const data = [
    4, 6, 5, 8, 7, 9, 6, 10, 12, 9, 11, 14, 12, 16, 14, 18, 15, 20, 17, 22, 19, 24, 21, 26, 23, 28, 25, 30, 27, 33,
  ];
  const max = Math.max(...data);
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-bold">WhatsApp clicks · 30 days</h2>
          <div className="text-xs text-charcoal/50">Trending up — your last week is your best week.</div>
        </div>
        <div className="inline-flex items-center gap-1 text-xs font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-1">
          <TrendingUp size={12} /> +24%
        </div>
      </div>
      <div className="h-40 flex items-end gap-1.5">
        {data.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end group">
            <div
              className="w-full rounded-md bg-gradient-to-t from-trust-700 to-trust-200 group-hover:from-trust-700 group-hover:to-amber transition-all"
              style={{ height: `${(v / max) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[11px] text-charcoal/40">
        <span>30 days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}

function CategoryBreakdown() {
  const rows = [
    { l: "Burst pipes / leak callouts", v: 38, p: 32 },
    { l: "Geyser replacements", v: 31, p: 26 },
    { l: "Drain unblocking", v: 18, p: 15 },
    { l: "Bathroom renovations", v: 12, p: 10 },
    { l: "Other", v: 21, p: 17 },
  ];
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-bold">What customers ask for</h2>
          <div className="text-xs text-charcoal/50">Top job types from your last 120 leads</div>
        </div>
      </div>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.l}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{r.l}</span>
              <span className="text-charcoal/60 num">
                {r.v} leads · {r.p}%
              </span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-cream border border-soft overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-trust to-trust-300"
                style={{ width: `${r.p * 2.6}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UpgradePrompt() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-charcoal text-cream p-5 lg:p-6">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber/30 blur-3xl" />
      <div className="relative">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-amber bg-amber/10 border border-amber/30 rounded-full px-2.5 py-1">
          <Sparkles size={12} />
          Upgrade to Featured
        </span>
        <h3 className="mt-3 font-display text-xl font-extrabold leading-tight">
          Be the top result in Durban North.
        </h3>
        <p className="mt-2 text-sm text-cream/75 leading-relaxed">
          Featured slots typically see 3.2× more WhatsApp clicks. Move up the page for
          R199/month — cancel anytime.
        </p>
        <div className="mt-4 flex items-center gap-2">
          <button className="btn-amber text-sm">
            Upgrade now <ArrowUpRight size={14} />
          </button>
          <button className="text-xs font-semibold text-cream/70 hover:text-white">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfileSections() {
  const sections = [
    { label: "Business info", status: "Complete", icon: Pencil },
    { label: "Services", status: "Complete", icon: Settings },
    { label: "Photos (6/12)", status: "Add more", icon: Camera },
    { label: "Reviews", status: "184 · 4.9★", icon: Star },
    { label: "Business hours", status: "Complete", icon: Calendar },
    {
      label: "Verification",
      status: "1 step left",
      icon: ShieldCheck,
      attention: true,
    },
  ];
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-bold">Edit profile</h2>
        <button className="text-xs font-semibold text-trust-700 hover:text-trust inline-flex items-center gap-1">
          <PlusCircle size={13} />
          Add section
        </button>
      </div>
      <div className="divide-y divide-soft">
        {sections.map((s) => (
          <button
            key={s.label}
            className="w-full flex items-center gap-3 py-3 text-left"
          >
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                s.attention ? "bg-amber-50 text-amber-700" : "bg-mint text-trust-700"
              }`}
            >
              <s.icon size={15} />
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">{s.label}</div>
              <div
                className={`text-[11px] ${
                  s.attention ? "text-amber-700 font-semibold" : "text-charcoal/50"
                }`}
              >
                {s.status}
              </div>
            </div>
            <ChevronRight size={16} className="text-charcoal/30" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ReviewsSummary({ provider }) {
  return (
    <div className="card p-5 lg:p-6">
      <h2 className="font-display text-lg font-bold">Reviews</h2>
      <div className="mt-3 flex items-center gap-3">
        <div className="font-display text-3xl font-extrabold num">{provider.rating.toFixed(1)}</div>
        <div>
          <Stars rating={provider.rating} size={14} />
          <div className="text-[11px] text-charcoal/50">Based on {provider.reviewCount} reviews</div>
        </div>
      </div>
      <div className="mt-4 space-y-1.5">
        {[5, 4, 3, 2, 1].map((s) => {
          const pct = s === 5 ? 86 : s === 4 ? 10 : s === 3 ? 3 : s === 2 ? 1 : 0;
          return (
            <div key={s} className="flex items-center gap-2 text-xs">
              <span className="w-3 text-charcoal/60">{s}</span>
              <Star
                size={11}
                className="text-amber"
                fill="currentColor"
                strokeWidth={0}
              />
              <div className="flex-1 h-1.5 rounded-full bg-cream border border-soft overflow-hidden">
                <div className="h-full bg-amber" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-9 text-right text-charcoal/50 num">{pct}%</span>
            </div>
          );
        })}
      </div>
      <button className="btn-ghost w-full justify-center mt-5 text-sm">
        Invite a customer to review
        <ArrowUpRight size={14} />
      </button>
    </div>
  );
}

/* ===================== INBOX TAB ===================== */

function InboxTab() {
  const conversations = [
    { name: "Sarah M.", suburb: "Umhlanga Ridge", preview: "Burst geyser, can you come now?", unread: 2, time: "12m", status: "New" },
    { name: "Pravesh N.", suburb: "Durban North", preview: "Quote for solar geyser please.", unread: 1, time: "1h", status: "New" },
    { name: "Lerato K.", suburb: "La Lucia", preview: "Leak under the kitchen sink — sorted now? Thanks!", unread: 0, time: "3h", status: "Replied" },
    { name: "Ahmed J.", suburb: "Glen Ashley", preview: "Replace toilet cistern please.", unread: 0, time: "1d", status: "Quoted" },
    { name: "Megan F.", suburb: "Umhlanga", preview: "Drain unblock — outside.", unread: 0, time: "1d", status: "Booked" },
  ];
  const [selected, setSelected] = useState(0);
  const c = conversations[selected];

  return (
    <div className="card overflow-hidden">
      <div className="grid lg:grid-cols-[320px_1fr] min-h-[520px]">
        <div className="border-r border-soft">
          <div className="p-4 border-b border-soft">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                placeholder="Search leads"
                className="w-full bg-cream border border-soft rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-trust/30"
              />
            </div>
            <div className="mt-2 flex items-center gap-1.5 overflow-x-auto">
              {["All", "Unread", "New", "Replied", "Quoted", "Booked"].map((f, i) => (
                <button
                  key={f}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border whitespace-nowrap ${
                    i === 0 ? "bg-charcoal text-white border-charcoal" : "bg-white text-charcoal/65 border-soft"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-soft overflow-y-auto">
            {conversations.map((conv, i) => (
              <button
                key={conv.name}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-4 flex items-start gap-3 transition ${
                  i === selected ? "bg-mint/40" : "hover:bg-cream"
                }`}
              >
                <Avatar name={conv.name} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold truncate">{conv.name}</div>
                    <span className="text-[10px] text-charcoal/50 shrink-0">{conv.time}</span>
                  </div>
                  <div className="text-[11px] text-charcoal/50">{conv.suburb}</div>
                  <div className="text-xs text-charcoal/70 mt-1 truncate">
                    {conv.preview}
                  </div>
                </div>
                {conv.unread > 0 && (
                  <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-amber text-charcoal text-[10px] font-bold px-1">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="p-4 border-b border-soft flex items-center gap-3">
            <Avatar name={c.name} size={40} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate flex items-center gap-2">
                {c.name}
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-1.5 py-0.5">
                  <MapPin size={10} /> {c.suburb}
                </span>
              </div>
              <div className="text-[11px] text-charcoal/55">Via FixLocal · just now</div>
            </div>
            <StatusPill status={c.status} />
            <button className="btn-whatsapp text-xs">
              <MessageCircle size={14} /> Open WA
            </button>
          </div>

          <div className="flex-1 p-4 space-y-3 bg-cream/30">
            <div className="self-start max-w-[80%] bg-white rounded-2xl rounded-tl-sm border border-soft p-3 text-sm">
              <div className="text-[10px] uppercase tracking-wider text-charcoal/40 font-bold mb-1">
                Customer · WhatsApp
              </div>
              {c.preview}
              <div className="text-[10px] text-charcoal/40 mt-1.5">14:32</div>
            </div>
            <div className="self-end max-w-[80%] bg-trust text-white rounded-2xl rounded-tr-sm p-3 text-sm ml-auto">
              <div className="text-[10px] uppercase tracking-wider text-white/70 font-bold mb-1">
                You · WhatsApp
              </div>
              Hi {c.name.split(" ")[0]}, sorry to hear that. Sharing my location and ETA shortly.
              <div className="text-[10px] text-white/70 mt-1.5">14:33</div>
            </div>
            <div className="self-start max-w-[60%] bg-white rounded-2xl rounded-tl-sm border border-soft p-3 text-xs text-charcoal/55 italic">
              Customer is typing…
            </div>
          </div>

          <div className="p-4 border-t border-soft">
            <div className="flex items-center gap-2">
              <input
                placeholder="Type a quick reply"
                className="input flex-1 text-sm"
              />
              <button className="btn-primary text-sm">
                <Send size={14} /> Send
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                "Can you share photos?",
                "I'm available within 1 hour",
                "Sending you a quote",
                "Booked for tomorrow 9am",
              ].map((t) => (
                <button
                  key={t}
                  className="text-[11px] font-semibold px-2.5 py-1.5 rounded-full border border-soft bg-white text-charcoal/70 hover:bg-cream"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== PROFILE TAB ===================== */

function ProfileTab({ provider }) {
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-5">
        <Section title="Business details" subtitle="Public profile info">
          <Field label="Business name" value={provider.name} />
          <Field label="Trade" value={provider.category} />
          <Field label="Years on the tools" value={`${provider.yearsActive} years`} />
          <Field label="Short blurb" value={provider.shortDescription} multiline />
        </Section>

        <Section title="Services" subtitle={`${provider.services.length} active`}>
          <div className="flex flex-wrap gap-1.5">
            {provider.services.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 bg-mint text-trust-700 border border-trust/15 rounded-full px-3 py-1 text-xs font-semibold"
              >
                {s}
              </span>
            ))}
            <button className="inline-flex items-center gap-1 text-xs font-bold text-trust-700 border border-dashed border-trust/30 rounded-full px-3 py-1 hover:bg-mint">
              <Plus size={12} /> Add
            </button>
          </div>
        </Section>

        <Section title="Service areas" subtitle={`${provider.areasServed.length} suburbs`}>
          <div className="flex flex-wrap gap-1.5">
            {provider.areasServed.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 bg-white border border-soft rounded-full px-3 py-1 text-xs font-semibold"
              >
                <MapPin size={11} className="text-trust" />
                {s}
              </span>
            ))}
            <button className="inline-flex items-center gap-1 text-xs font-bold text-charcoal/55 border border-dashed border-soft rounded-full px-3 py-1 hover:bg-cream">
              <Plus size={12} /> Add suburb
            </button>
          </div>
        </Section>

        <Section title="Photos" subtitle="6 of 12 uploaded">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {provider.photos.map((c, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl relative overflow-hidden"
                style={{ background: c }}
              >
                <div className="absolute inset-0 dot-grid-light opacity-40" />
              </div>
            ))}
            <button className="aspect-square rounded-xl border-2 border-dashed border-soft flex flex-col items-center justify-center text-charcoal/50 hover:border-trust hover:text-trust transition">
              <Plus size={20} />
              <span className="text-[10px] font-bold mt-1">Add photo</span>
            </button>
          </div>
        </Section>
      </div>

      <aside className="space-y-5">
        <div className="card overflow-hidden">
          <div className="h-24">
            <ProviderCover provider={provider} className="rounded-none" />
          </div>
          <div className="p-5">
            <div className="text-[10px] uppercase tracking-wider text-trust-700 font-bold">
              How customers see you
            </div>
            <div className="mt-1 font-display text-base font-bold">{provider.name}</div>
            <div className="text-[11px] text-charcoal/55">{provider.category} · {provider.area}</div>
            <div className="mt-2 flex items-center gap-1">
              <Stars rating={provider.rating} size={11} />
              <span className="text-[10px] font-semibold">{provider.rating}</span>
            </div>
            <Link to={`/provider/${provider.id}`} className="btn-ghost w-full justify-center text-sm mt-4">
              <Eye size={14} /> Preview live profile
            </Link>
          </div>
        </div>
        <div className="card p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">SEO health</div>
          <div className="mt-2 font-display text-2xl font-extrabold">A−</div>
          <div className="text-xs text-charcoal/55 mt-1">
            Add 2 more photos and verify your address to reach A+.
          </div>
        </div>
      </aside>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-base font-bold">{title}</h3>
          <div className="text-xs text-charcoal/50">{subtitle}</div>
        </div>
        <button className="text-xs font-semibold text-trust-700 hover:text-trust">
          Edit
        </button>
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, multiline }) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="text-[11px] uppercase tracking-wider text-charcoal/45 font-semibold">
        {label}
      </div>
      <div
        className={`mt-1 text-sm ${multiline ? "text-charcoal/80 leading-relaxed" : "font-semibold"}`}
      >
        {value}
      </div>
    </div>
  );
}

/* ===================== REVIEWS TAB ===================== */

function ReviewsTab({ provider }) {
  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      <div className="space-y-4">
        <div className="card p-5 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-lg font-bold">All reviews</h3>
              <div className="text-xs text-charcoal/50">{provider.reviewCount} total · 6 in the last 30 days</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="btn-ghost text-xs">
                <Filter size={12} /> Filter
              </button>
              <button className="btn-ghost text-xs">
                <Download size={12} /> Export
              </button>
            </div>
          </div>
          <div className="divide-y divide-soft">
            {provider.reviews.map((r, i) => (
              <div key={i} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={r.author} size={36} />
                    <div>
                      <div className="text-sm font-semibold">{r.author}</div>
                      <div className="text-[11px] text-charcoal/55">
                        {r.suburb} · {r.date}
                      </div>
                    </div>
                  </div>
                  <Stars rating={r.rating} size={13} />
                </div>
                <p className="mt-2.5 text-sm text-charcoal/80 leading-relaxed">{r.body}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-charcoal/55">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-trust" />
                    {r.job}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <button className="btn-ghost text-xs">Reply publicly</button>
                  <button className="text-xs font-semibold text-charcoal/50 hover:text-charcoal">
                    Report review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <aside className="space-y-5">
        <div className="card p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">
            Invite customers to review
          </div>
          <p className="mt-2 text-sm text-charcoal/70">
            Pro plan unlocks WhatsApp + SMS review invites. Bulk-send to the last 30 jobs in a tap.
          </p>
          <button className="btn-primary w-full justify-center text-sm mt-4">
            <Send size={14} /> Send invites
          </button>
        </div>
        <div className="card p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">
            Response rate
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold">86%</div>
          <div className="text-xs text-charcoal/55 mt-1">
            You reply to 86% of reviews — above the 60% average. Customers love this.
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ===================== ANALYTICS TAB ===================== */

function AnalyticsTab() {
  return (
    <div className="space-y-6">
      <MetricsGrid />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5 lg:p-6">
          <h3 className="font-display text-lg font-bold">Lead source mix</h3>
          <div className="text-xs text-charcoal/50">Where your last 90 days of leads came from</div>
          <div className="mt-5 space-y-4">
            {[
              { l: "Suburb search results", v: 58, c: "bg-trust" },
              { l: "FixLocal homepage featured", v: 22, c: "bg-amber" },
              { l: "Provider profile direct visits", v: 12, c: "bg-charcoal" },
              { l: "SEO long-tail (Google)", v: 8, c: "bg-trust-300" },
            ].map((r) => (
              <div key={r.l}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{r.l}</span>
                  <span className="text-charcoal/60 num">{r.v}%</span>
                </div>
                <div className="mt-1.5 h-2.5 rounded-full bg-cream border border-soft overflow-hidden">
                  <div className={`h-full ${r.c}`} style={{ width: `${r.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 lg:p-6">
          <h3 className="font-display text-lg font-bold">Top search keywords</h3>
          <div className="text-xs text-charcoal/50">What customers typed to find you</div>
          <div className="mt-5 divide-y divide-soft">
            {[
              { k: "plumber durban north", v: 184, d: "+24%" },
              { k: "geyser replacement umhlanga", v: 142, d: "+18%" },
              { k: "emergency plumber", v: 96, d: "+12%" },
              { k: "burst pipe la lucia", v: 78, d: "+8%" },
              { k: "pirb certified plumber", v: 64, d: "+6%" },
              { k: "blocked drain glen ashley", v: 52, d: "+4%" },
            ].map((r) => (
              <div key={r.k} className="flex items-center justify-between py-2.5 text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <Search size={12} className="text-charcoal/35 shrink-0" />
                  <span className="truncate">{r.k}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold num">{r.v}</span>
                  <span className="text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-1.5 py-0.5">
                    {r.d}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PerformanceChart />

      <div className="card p-5 lg:p-6">
        <h3 className="font-display text-lg font-bold">Conversion funnel</h3>
        <div className="text-xs text-charcoal/50 mb-5">From profile view to booked job</div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { l: "Profile views", v: "1,284", d: "100%", w: 100, c: "bg-charcoal" },
            { l: "Clicked WhatsApp", v: "312", d: "24.3%", w: 80, c: "bg-trust" },
            { l: "Replied to lead", v: "203", d: "15.8%", w: 60, c: "bg-amber" },
            { l: "Booked job", v: "47", d: "3.7%", w: 35, c: "bg-trust-700" },
          ].map((s, i) => (
            <div key={s.l} className="rounded-xl bg-cream border border-soft p-4 relative overflow-hidden">
              <div className={`absolute inset-y-0 left-0 ${s.c} opacity-10`} style={{ width: `${s.w}%` }} />
              <div className="relative">
                <div className="text-[10px] uppercase tracking-wider text-charcoal/45 font-semibold">
                  Step 0{i + 1}
                </div>
                <div className="font-display text-2xl font-extrabold mt-1 num">{s.v}</div>
                <div className="text-xs font-medium">{s.l}</div>
                <div className="text-[11px] text-charcoal/55 mt-1">{s.d} of views</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== BILLING TAB ===================== */

function BillingTab() {
  const invoices = [
    { id: "INV-2026-001", date: "1 May 2026", plan: "Pro · monthly", amount: "R99.00", status: "Paid" },
    { id: "INV-2026-002", date: "1 Apr 2026", plan: "Pro · monthly", amount: "R99.00", status: "Paid" },
    { id: "INV-2026-003", date: "1 Mar 2026", plan: "Pro · monthly", amount: "R99.00", status: "Paid" },
    { id: "INV-2026-004", date: "1 Feb 2026", plan: "Starter · monthly", amount: "R49.00", status: "Paid" },
  ];
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-5">
        <div className="card p-5 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">Your plan</h3>
              <div className="text-xs text-charcoal/50">Pro · billed monthly</div>
            </div>
            <button className="btn-ghost text-xs">Change plan</button>
          </div>
          <div className="mt-5 grid sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-mint/40 border border-trust/15 p-4">
              <div className="text-[10px] uppercase tracking-wider text-trust-700 font-bold">
                Current
              </div>
              <div className="font-display text-2xl font-extrabold mt-1">Pro</div>
              <div className="text-xs text-charcoal/60">R99 / month</div>
            </div>
            <div className="rounded-xl bg-cream border border-soft p-4">
              <div className="text-[10px] uppercase tracking-wider text-charcoal/45 font-bold">
                Next charge
              </div>
              <div className="font-display text-lg font-extrabold mt-1">1 Jun 2026</div>
              <div className="text-xs text-charcoal/60">R99.00</div>
            </div>
            <div className="rounded-xl bg-charcoal text-cream p-4">
              <div className="text-[10px] uppercase tracking-wider text-amber font-bold">
                Annual saving
              </div>
              <div className="font-display text-lg font-extrabold mt-1">R237.60/yr</div>
              <div className="text-xs text-cream/70">Switch to yearly →</div>
            </div>
          </div>
        </div>

        <div className="card p-5 lg:p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Payment method</h3>
            <button className="text-xs font-semibold text-trust-700 hover:text-trust">
              Update
            </button>
          </div>
          <div className="mt-4 rounded-xl border border-soft bg-cream p-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-12 items-center justify-center rounded-lg bg-charcoal text-cream font-bold text-xs">
              VISA
            </span>
            <div>
              <div className="text-sm font-semibold">•••• •••• •••• 4429</div>
              <div className="text-[11px] text-charcoal/55">Expires 09 / 2028</div>
            </div>
            <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-trust-700 bg-white border border-trust/15 rounded-full px-2 py-0.5">
              <ShieldCheck size={11} /> 3D-Secure
            </span>
          </div>
        </div>

        <div className="card p-5 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold">Invoices</h3>
            <button className="btn-ghost text-xs">
              <Download size={12} /> Download all
            </button>
          </div>
          <div className="divide-y divide-soft">
            {invoices.map((inv) => (
              <div key={inv.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mint text-trust-700 shrink-0">
                    <Receipt size={14} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{inv.id}</div>
                    <div className="text-[11px] text-charcoal/55">
                      {inv.date} · {inv.plan}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-semibold num">{inv.amount}</div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-trust-700 bg-mint border border-trust/15 rounded-full px-2 py-0.5">
                  <CheckCircle2 size={11} /> {inv.status}
                </span>
                <button className="text-xs font-semibold text-charcoal/55 hover:text-charcoal inline-flex items-center gap-1">
                  <ExternalLink size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-5">
        <div className="card p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50">
            ROI this month
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold num">R38,400</div>
          <div className="text-xs text-charcoal/55 mt-1">
            Booked jobs via FixLocal · 388× your Pro fee
          </div>
        </div>
        <div className="card p-5 bg-charcoal text-cream border-charcoal">
          <div className="text-xs font-bold uppercase tracking-wider text-amber">
            Upgrade to Featured
          </div>
          <div className="mt-2 font-display text-lg font-extrabold">R199/mo</div>
          <p className="mt-2 text-sm text-cream/70">
            Top-of-page placement + homepage rotation. R100/mo more for ~3× the leads.
          </p>
          <button className="btn-amber w-full justify-center text-sm mt-4">
            Upgrade
            <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="card p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/50 inline-flex items-center gap-1.5">
            <CreditCard size={12} /> Payment security
          </div>
          <p className="mt-2 text-xs text-charcoal/70 leading-relaxed">
            All charges via Stripe + PayFast. 3D-Secure enforced. Your card details never
            touch FixLocal servers.
          </p>
        </div>
      </aside>
    </div>
  );
}

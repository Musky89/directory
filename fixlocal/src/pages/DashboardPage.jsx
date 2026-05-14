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
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import DashboardMetric from "../components/DashboardMetric.jsx";
import ProviderCover from "../components/ProviderCover.jsx";
import Stars from "../components/Stars.jsx";
import {
  providers,
  dashboardMetrics as m,
  dashboardLeads,
} from "../data/mockData.js";

export default function DashboardPage() {
  const provider = providers[0];

  return (
    <PageShell>
      <div className="section pt-6 pb-2">
        <div className="text-xs text-charcoal/50 flex items-center gap-1.5">
          <Link to="/" className="hover:text-charcoal">FixLocal</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal/80">Provider dashboard</span>
        </div>
      </div>

      <div className="section py-6 grid xl:grid-cols-[260px_1fr] gap-8">
        <Sidebar provider={provider} />
        <div className="space-y-8">
          <TopBar provider={provider} />
          <ProfileCompletion />
          <MetricsGrid />
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <LeadsTable />
              <PerformanceChart />
            </div>
            <div className="space-y-6">
              <UpgradePrompt />
              <ProfileSections />
              <ReviewsSummary provider={provider} />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function Sidebar({ provider }) {
  const items = [
    { label: "Overview", icon: BarChart3, active: true },
    { label: "Leads", icon: Inbox, badge: "5" },
    { label: "Profile", icon: Pencil },
    { label: "Reviews", icon: Star },
    { label: "Photos", icon: Camera },
    { label: "Billing", icon: Wallet },
    { label: "Settings", icon: Settings },
  ];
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
          {items.map((it) => (
            <button
              key={it.label}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition ${
                it.active
                  ? "bg-charcoal text-white"
                  : "text-charcoal/75 hover:bg-cream"
              }`}
            >
              <it.icon size={16} />
              <span className="flex-1 text-left font-medium">{it.label}</span>
              {it.badge && (
                <span
                  className={`text-[10px] font-bold rounded-full px-2 py-0.5 ${
                    it.active ? "bg-amber text-charcoal" : "bg-amber text-charcoal"
                  }`}
                >
                  {it.badge}
                </span>
              )}
            </button>
          ))}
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

function TopBar({ provider }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/50">
          Welcome back
        </div>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
          {provider.name.split(" ")[0]} dashboard
        </h1>
        <div className="text-sm text-charcoal/60 mt-1">
          Here's how your profile is performing in the last 30 days.
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="btn-ghost text-sm">
          <Bell size={16} />
          <span>Notifications</span>
          <span className="ml-1 inline-flex items-center justify-center h-5 min-w-[1.25rem] rounded-full bg-amber text-charcoal text-[10px] font-bold px-1">3</span>
        </button>
        <Link to={`/provider/${provider.id}`} className="btn-dark text-sm">
          <Eye size={16} />
          View public profile
        </Link>
      </div>
    </div>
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
            <div className="font-display text-4xl font-extrabold">{pct}%</div>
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
                s.done
                  ? "bg-mint/50 border-trust/15"
                  : "bg-white border-soft"
              }`}
            >
              {s.done ? (
                <CheckCircle2 size={16} className="text-trust shrink-0" />
              ) : (
                <Circle size={16} className="text-charcoal/30 shrink-0" />
              )}
              <span className={s.done ? "text-charcoal/70 line-through decoration-trust/40" : "font-medium"}>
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

function LeadsTable() {
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-bold">Recent leads</h2>
          <div className="text-xs text-charcoal/50">From WhatsApp, calls and quote forms</div>
        </div>
        <button className="btn-ghost text-xs">See all</button>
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
            {dashboardLeads.map((l) => (
              <tr key={l.id} className="text-sm">
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-9 rounded-full bg-trust/10 text-trust-700 inline-flex items-center justify-center text-[11px] font-bold">
                      {l.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <div>
                      <div className="font-semibold">{l.name}</div>
                      <div className="text-[11px] text-charcoal/50">{l.suburb}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-charcoal/80">{l.job}</td>
                <td className="py-3">
                  <span className={`chip ${
                    l.channel === "WhatsApp" ? "chip-mint" : l.channel === "Call" ? "chip-amber" : ""
                  }`}>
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
    New: "bg-amber-50 text-amber-600 border-amber/30",
    Replied: "bg-mint text-trust-700 border-trust/20",
    Quoted: "bg-white text-charcoal/70 border-soft",
    Booked: "bg-charcoal text-white border-charcoal",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${map[status] || map.New}`}>
      {status}
    </span>
  );
}

function PerformanceChart() {
  // Simple sparkline-style bar chart
  const data = [4, 6, 5, 8, 7, 9, 6, 10, 12, 9, 11, 14, 12, 16, 14, 18, 15, 20, 17, 22, 19, 24, 21, 26, 23, 28, 25, 30, 27, 33];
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
          Featured slots typically see 3.2× more WhatsApp clicks. Move up the page for R199/month — cancel anytime.
        </p>
        <div className="mt-4 flex items-center gap-2">
          <button className="btn-amber text-sm">Upgrade now <ArrowUpRight size={14} /></button>
          <button className="btn-ghost text-xs bg-transparent text-cream border-cream/20 hover:bg-cream/10 hover:text-white">Maybe later</button>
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
    { label: "Verification", status: "1 step left", icon: ShieldCheck, attention: true },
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
            <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${s.attention ? "bg-amber-50 text-amber-600" : "bg-mint text-trust-700"}`}>
              <s.icon size={15} />
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">{s.label}</div>
              <div className={`text-[11px] ${s.attention ? "text-amber-600 font-semibold" : "text-charcoal/50"}`}>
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
        <div className="font-display text-3xl font-extrabold">{provider.rating.toFixed(1)}</div>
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
              <Star size={11} className="text-amber" fill="currentColor" strokeWidth={0} />
              <div className="flex-1 h-1.5 rounded-full bg-cream border border-soft overflow-hidden">
                <div className="h-full bg-amber" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-9 text-right text-charcoal/50">{pct}%</span>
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

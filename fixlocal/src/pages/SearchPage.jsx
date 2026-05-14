import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  Map,
  List,
  X,
  ChevronDown,
  Star,
  BadgeCheck,
  Zap,
  Clock,
} from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import SearchBar from "../components/SearchBar.jsx";
import ProviderCard from "../components/ProviderCard.jsx";
import { providers, categories } from "../data/mockData.js";

const RATING_OPTIONS = [
  { value: 0, label: "Any rating" },
  { value: 3, label: "3.0+" },
  { value: 4, label: "4.0+" },
  { value: 4.5, label: "4.5+" },
];

const RESPONSE_OPTIONS = [
  { value: 0, label: "Any time" },
  { value: 30, label: "Within 30 min" },
  { value: 60, label: "Within 1 hr" },
  { value: 240, label: "Within 4 hrs" },
];

function parseResponse(str) {
  const match = str.match(/(\d+)\s*(min|hour|hr)/i);
  if (!match) return 999;
  const n = parseInt(match[1], 10);
  return /hour|hr/i.test(match[2]) ? n * 60 : n;
}

export default function SearchPage() {
  const [params] = useSearchParams();
  const initialService = params.get("q") || params.get("cat") || "";
  const initialLocation = params.get("loc") || "";

  const [category, setCategory] = useState(params.get("cat") || "all");
  const [location, setLocation] = useState(initialLocation);
  const [minRating, setMinRating] = useState(0);
  const [maxResponse, setMaxResponse] = useState(0);
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [showMap, setShowMap] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sort, setSort] = useState("rating");

  const resultsRaw = useMemo(() => {
    return providers.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (location) {
        const loc = location.toLowerCase();
        const matches =
          p.area.toLowerCase().includes(loc) ||
          p.areasServed.some((a) => a.toLowerCase().includes(loc));
        if (!matches) return false;
      }
      if (minRating && p.rating < minRating) return false;
      if (maxResponse && parseResponse(p.responseTime) > maxResponse) return false;
      if (emergencyOnly && !p.emergency) return false;
      if (verifiedOnly && !p.verified) return false;
      return true;
    });
  }, [category, location, minRating, maxResponse, emergencyOnly, verifiedOnly]);

  const results = useMemo(() => {
    const list = [...resultsRaw];
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "reviews") list.sort((a, b) => b.reviewCount - a.reviewCount);
    if (sort === "response") list.sort((a, b) => parseResponse(a.responseTime) - parseResponse(b.responseTime));
    return list;
  }, [resultsRaw, sort]);

  const clearFilters = () => {
    setCategory("all");
    setLocation("");
    setMinRating(0);
    setMaxResponse(0);
    setEmergencyOnly(false);
    setVerifiedOnly(true);
  };

  const headerLabel = `${
    category === "all" ? "All pros" : categories.find((c) => c.slug === category)?.name || "Pros"
  }${location ? ` in ${location}` : ""}`;

  return (
    <PageShell>
      {/* Sticky search bar */}
      <div className="border-b border-soft bg-cream/80 backdrop-blur sticky top-16 lg:top-20 z-30">
        <div className="section py-4">
          <SearchBar
            variant="compact"
            initialService={initialService}
            initialLocation={initialLocation}
          />
        </div>
      </div>

      <div className="section py-6 lg:py-8">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {headerLabel}
            </h1>
            <div className="text-sm text-charcoal/60 mt-1">
              {results.length} verified pros · sorted by{" "}
              <span className="font-semibold text-charcoal">
                {sort === "rating" ? "highest rating" : sort === "reviews" ? "most reviews" : "fastest response"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SortDropdown sort={sort} setSort={setSort} />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden btn-ghost text-sm"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <div className="hidden md:inline-flex items-center bg-white border border-soft rounded-full p-1">
              <button
                onClick={() => setShowMap(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  !showMap ? "bg-charcoal text-white" : "text-charcoal/70"
                }`}
              >
                <List size={14} />
                List
              </button>
              <button
                onClick={() => setShowMap(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  showMap ? "bg-charcoal text-white" : "text-charcoal/70"
                }`}
              >
                <Map size={14} />
                Map
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid lg:grid-cols-[260px_1fr] xl:grid-cols-[280px_1fr] gap-6 lg:gap-8">
          {/* Sidebar filters */}
          <aside className="hidden lg:block sticky top-44 self-start">
            <Filters
              category={category}
              setCategory={setCategory}
              location={location}
              setLocation={setLocation}
              minRating={minRating}
              setMinRating={setMinRating}
              maxResponse={maxResponse}
              setMaxResponse={setMaxResponse}
              emergencyOnly={emergencyOnly}
              setEmergencyOnly={setEmergencyOnly}
              verifiedOnly={verifiedOnly}
              setVerifiedOnly={setVerifiedOnly}
              clearFilters={clearFilters}
            />
          </aside>

          {/* Results */}
          <div>
            <div className={`grid gap-5 ${showMap ? "xl:grid-cols-[1fr_360px]" : ""}`}>
              <div className="flex flex-col gap-4">
                {results.length === 0 && (
                  <div className="card p-10 text-center">
                    <div className="font-display text-xl font-bold">No pros match those filters.</div>
                    <p className="mt-2 text-sm text-charcoal/60">
                      Try widening your area or removing the rating filter.
                    </p>
                    <button onClick={clearFilters} className="btn-primary mt-5">
                      Reset filters
                    </button>
                  </div>
                )}
                {results.map((p) => (
                  <ProviderCard key={p.id} provider={p} layout="list" />
                ))}
              </div>
              {showMap && results.length > 0 && (
                <MapPanel providers={results} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile filter sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-charcoal/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto bg-cream rounded-t-3xl border-t border-soft">
            <div className="p-5 flex items-center justify-between sticky top-0 bg-cream/95 backdrop-blur border-b border-soft">
              <div className="font-display text-lg font-bold">Filters</div>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-soft bg-white"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5">
              <Filters
                category={category}
                setCategory={setCategory}
                location={location}
                setLocation={setLocation}
                minRating={minRating}
                setMinRating={setMinRating}
                maxResponse={maxResponse}
                setMaxResponse={setMaxResponse}
                emergencyOnly={emergencyOnly}
                setEmergencyOnly={setEmergencyOnly}
                verifiedOnly={verifiedOnly}
                setVerifiedOnly={setVerifiedOnly}
                clearFilters={clearFilters}
              />
              <button
                className="btn-primary w-full mt-6 justify-center"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {results.length} pros
              </button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}

function Filters({
  category,
  setCategory,
  location,
  setLocation,
  minRating,
  setMinRating,
  maxResponse,
  setMaxResponse,
  emergencyOnly,
  setEmergencyOnly,
  verifiedOnly,
  setVerifiedOnly,
  clearFilters,
}) {
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between">
        <div className="font-display text-base font-bold">Filters</div>
        <button
          onClick={clearFilters}
          className="text-xs font-semibold text-charcoal/60 hover:text-charcoal underline-offset-2 hover:underline"
        >
          Reset
        </button>
      </div>

      <FilterGroup label="Category">
        <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
          <label className="filter-radio">
            <input
              type="radio"
              name="cat"
              checked={category === "all"}
              onChange={() => setCategory("all")}
            />
            <span>All categories</span>
          </label>
          {categories.map((c) => (
            <label key={c.slug} className="filter-radio">
              <input
                type="radio"
                name="cat"
                checked={category === c.slug}
                onChange={() => setCategory(c.slug)}
              />
              <span>{c.name}</span>
              <span className="text-[11px] text-charcoal/40 ml-auto">{c.count}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Location">
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Suburb, e.g. Umhlanga"
          className="input text-sm"
        />
      </FilterGroup>

      <FilterGroup label="Minimum rating">
        <div className="grid grid-cols-2 gap-2">
          {RATING_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => setMinRating(o.value)}
              className={`text-sm rounded-xl px-3 py-2 border transition ${
                minRating === o.value
                  ? "bg-mint border-trust/30 text-trust-700 font-semibold"
                  : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
              }`}
            >
              {o.value > 0 && <Star size={12} className="inline -mt-0.5 mr-1 text-amber" fill="currentColor" strokeWidth={0} />}
              {o.label}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Response time">
        <div className="grid grid-cols-2 gap-2">
          {RESPONSE_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => setMaxResponse(o.value)}
              className={`text-sm rounded-xl px-3 py-2 border transition ${
                maxResponse === o.value
                  ? "bg-mint border-trust/30 text-trust-700 font-semibold"
                  : "bg-white border-soft text-charcoal/70 hover:border-charcoal/30"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="More">
        <div className="flex flex-col gap-2.5">
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
            />
            <span className="inline-flex items-center gap-1.5 text-sm">
              <BadgeCheck size={14} className="text-trust" />
              Verified only
            </span>
          </label>
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={emergencyOnly}
              onChange={(e) => setEmergencyOnly(e.target.checked)}
            />
            <span className="inline-flex items-center gap-1.5 text-sm">
              <Zap size={14} className="text-amber-600" />
              24/7 emergency available
            </span>
          </label>
        </div>
      </FilterGroup>

      <style>{`
        .filter-radio, .filter-toggle {
          display: flex; align-items: center; gap: .55rem;
          padding: .45rem .25rem; border-radius: .5rem; cursor: pointer;
          font-size: .875rem; color: #111827cc;
        }
        .filter-radio:hover, .filter-toggle:hover { background: #F8F5EF; }
        .filter-radio input[type=radio], .filter-toggle input[type=checkbox] {
          accent-color: #127C56;
        }
      `}</style>
    </div>
  );
}

function FilterGroup({ label, children }) {
  return (
    <div className="mt-5 first:mt-5">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50 mb-2">
        {label}
      </div>
      {children}
    </div>
  );
}

function SortDropdown({ sort, setSort }) {
  const [open, setOpen] = useState(false);
  const options = [
    { v: "rating", l: "Highest rating", icon: Star },
    { v: "reviews", l: "Most reviews", icon: BadgeCheck },
    { v: "response", l: "Fastest response", icon: Clock },
  ];
  const current = options.find((o) => o.v === sort);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        className="btn-ghost text-sm"
      >
        Sort: <span className="font-semibold">{current?.l}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-soft rounded-2xl shadow-cardHover z-30 overflow-hidden">
          {options.map((o) => (
            <button
              key={o.v}
              onMouseDown={() => {
                setSort(o.v);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2 hover:bg-cream ${
                sort === o.v ? "text-trust-700 font-semibold" : "text-charcoal/80"
              }`}
            >
              <o.icon size={14} />
              {o.l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function MapPanel({ providers }) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-44 card p-3 overflow-hidden">
        <div className="relative h-[640px] rounded-xl overflow-hidden bg-mint/30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(18,124,86,0.10) 0%, rgba(255,255,255,0) 60%), repeating-linear-gradient(0deg, rgba(17,24,39,0.05) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(17,24,39,0.05) 0 1px, transparent 1px 24px)",
            }}
          />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 640" fill="none" aria-hidden="true">
            <path d="M0 200 C 100 160, 200 280, 320 180 S 460 100, 460 100" stroke="#127C56" strokeOpacity="0.25" strokeWidth="6" />
            <path d="M60 0 C 100 200, 80 380, 200 640" stroke="#111827" strokeOpacity="0.10" strokeWidth="4" />
            <path d="M280 0 C 220 200, 320 380, 320 640" stroke="#111827" strokeOpacity="0.10" strokeWidth="4" />
            <path d="M0 480 C 80 440, 200 520, 400 460" stroke="#111827" strokeOpacity="0.10" strokeWidth="4" />
          </svg>

          {providers.slice(0, 8).map((p, i) => {
            const positions = [
              { x: "20%", y: "20%" },
              { x: "60%", y: "18%" },
              { x: "75%", y: "40%" },
              { x: "40%", y: "45%" },
              { x: "30%", y: "65%" },
              { x: "65%", y: "70%" },
              { x: "20%", y: "82%" },
              { x: "78%", y: "88%" },
            ];
            const pos = positions[i] || { x: "50%", y: "50%" };
            return (
              <div
                key={p.id}
                className="absolute -translate-x-1/2 -translate-y-full group"
                style={{ left: pos.x, top: pos.y }}
              >
                <div
                  className="px-2.5 py-1.5 rounded-full text-[11px] font-bold text-white shadow-soft flex items-center gap-1 hover:scale-105 transition cursor-pointer"
                  style={{ background: p.coverColor }}
                >
                  <Star size={11} fill="currentColor" strokeWidth={0} />
                  {p.rating.toFixed(1)}
                </div>
                <div className="w-2 h-2 rounded-full mx-auto mt-0.5" style={{ background: p.coverColor }} />
              </div>
            );
          })}

          <div className="absolute top-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl border border-soft px-3 py-2 shadow-soft">
            <div className="text-[11px] font-semibold text-charcoal/60">
              Showing {providers.length} pros in this area
            </div>
          </div>

          <div className="absolute bottom-3 left-3 right-3 bg-white rounded-xl border border-soft p-3 shadow-card flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <div
                className="w-full h-full"
                style={{ background: providers[0].coverColor }}
              />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{providers[0].name}</div>
              <div className="text-[11px] text-charcoal/50">{providers[0].area}</div>
            </div>
            <span className="ml-auto text-xs font-semibold text-trust-700">View →</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

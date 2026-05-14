import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { categories, suburbs } from "../data/mockData.js";

export default function SearchBar({
  variant = "hero",
  initialService = "",
  initialLocation = "",
}) {
  const [service, setService] = useState(initialService);
  const [location, setLocation] = useState(initialLocation);
  const [showServices, setShowServices] = useState(false);
  const [showSuburbs, setShowSuburbs] = useState(false);
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (service) params.set("q", service);
    if (location) params.set("loc", location);
    navigate(`/search?${params.toString()}`);
  };

  const isHero = variant === "hero";

  const filteredCats = categories.filter((c) =>
    c.name.toLowerCase().includes(service.toLowerCase())
  );
  const filteredSubs = suburbs.filter((s) =>
    s.name.toLowerCase().includes(location.toLowerCase())
  );

  return (
    <form
      onSubmit={onSubmit}
      className={`relative w-full ${
        isHero
          ? "bg-white p-2 rounded-2xl border border-soft shadow-card"
          : "bg-white p-1.5 rounded-2xl border border-soft shadow-soft"
      }`}
    >
      <div
        className={`grid ${
          isHero ? "md:grid-cols-[1.2fr_1fr_auto]" : "md:grid-cols-[1.2fr_1fr_auto]"
        } gap-1.5`}
      >
        {/* Service input */}
        <div className="relative">
          <label className="absolute left-12 top-2 text-[11px] font-semibold uppercase tracking-wider text-charcoal/40 pointer-events-none">
            Service
          </label>
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
          />
          <input
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              setShowServices(true);
              setShowSuburbs(false);
            }}
            onFocus={() => {
              setShowServices(true);
              setShowSuburbs(false);
            }}
            onBlur={() => setTimeout(() => setShowServices(false), 120)}
            placeholder="What do you need? e.g. Plumber"
            className="w-full pl-12 pr-4 pt-7 pb-2.5 rounded-xl bg-white text-sm font-medium text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:bg-mint/40 transition"
          />
          {showServices && filteredCats.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-soft rounded-2xl shadow-cardHover z-30 overflow-hidden">
              <div className="px-4 py-2 text-[11px] uppercase tracking-wider text-charcoal/40 font-semibold border-b border-soft">
                Popular services
              </div>
              <div className="max-h-64 overflow-y-auto">
                {filteredCats.slice(0, 6).map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onMouseDown={() => {
                      setService(c.name);
                      setShowServices(false);
                    }}
                    className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-cream transition"
                  >
                    <div>
                      <div className="text-sm font-medium">{c.name}</div>
                      <div className="text-[11px] text-charcoal/50">{c.blurb}</div>
                    </div>
                    <div className="text-[11px] text-charcoal/50">{c.count}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Location input */}
        <div className="relative md:border-l border-soft md:pl-1">
          <label className="absolute left-12 top-2 text-[11px] font-semibold uppercase tracking-wider text-charcoal/40 pointer-events-none">
            Where
          </label>
          <MapPin
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
          />
          <input
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setShowSuburbs(true);
              setShowServices(false);
            }}
            onFocus={() => {
              setShowSuburbs(true);
              setShowServices(false);
            }}
            onBlur={() => setTimeout(() => setShowSuburbs(false), 120)}
            placeholder="Suburb or city, e.g. Durban North"
            className="w-full pl-12 pr-4 pt-7 pb-2.5 rounded-xl bg-white text-sm font-medium text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:bg-mint/40 transition"
          />
          {showSuburbs && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-soft rounded-2xl shadow-cardHover z-30 overflow-hidden">
              <div className="px-4 py-2 text-[11px] uppercase tracking-wider text-charcoal/40 font-semibold border-b border-soft">
                Suburbs & cities
              </div>
              <div className="max-h-64 overflow-y-auto">
                {filteredSubs.slice(0, 8).map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onMouseDown={() => {
                      setLocation(s.name);
                      setShowSuburbs(false);
                    }}
                    className="w-full text-left px-4 py-2.5 flex items-center justify-between hover:bg-cream transition"
                  >
                    <span className="text-sm font-medium inline-flex items-center gap-2">
                      <MapPin size={13} className="text-charcoal/40" />
                      {s.name}
                    </span>
                    <span className="text-[11px] text-charcoal/50">{s.province}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="btn-primary h-full px-6 text-sm md:text-base">
          <Search size={18} />
          <span className="hidden sm:inline">Search pros</span>
          <span className="sm:hidden">Search</span>
        </button>
      </div>
    </form>
  );
}

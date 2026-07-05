"use client";

import { useState, useMemo } from "react";
import {
  MOCK_FILINGS,
  EVENT_TYPES,
  SECTORS,
  MARKET_CAPS,
  EVENT_COLORS,
  type EventType,
  type Sector,
  type MarketCap,
  type Filing,
} from "@/lib/mockData";

function timeAgo(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function FilingCard({ filing }: { filing: Filing }) {
  const colors = EVENT_COLORS[filing.eventType];
  return (
    <div className="group border border-zinc-800 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-150 p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Top row */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="font-mono font-bold text-white text-sm tracking-wide">
              {filing.ticker}
            </span>
            <span className="text-zinc-500 text-sm truncate">{filing.company}</span>
            <span
              className={`ml-auto shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}
            >
              {filing.eventType}
            </span>
          </div>

          {/* Headline */}
          <p className="text-zinc-100 text-sm font-medium leading-snug mb-1.5">
            {filing.headline}
          </p>

          {/* Detail */}
          <p className="text-zinc-400 text-xs leading-relaxed mb-3">{filing.detail}</p>

          {/* Bottom meta */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-mono bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">
              {filing.form}
            </span>
            <span className="text-xs text-zinc-500">{filing.sector}</span>
            <span className="text-xs text-zinc-600">{filing.marketCap}</span>
            <span className="text-xs text-zinc-600 ml-auto">{timeAgo(filing.filedAt)}</span>
            <a
              href={filing.secUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              SEC filing ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LiveFeed() {
  const [selectedEvents, setSelectedEvents] = useState<Set<EventType>>(new Set());
  const [selectedSector, setSelectedSector] = useState<Sector | "All">("All");
  const [selectedMarketCap, setSelectedMarketCap] = useState<MarketCap | "Any">("Any");

  const toggleEvent = (ev: EventType) => {
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      if (next.has(ev)) next.delete(ev);
      else next.add(ev);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return MOCK_FILINGS.filter((f) => {
      if (selectedEvents.size > 0 && !selectedEvents.has(f.eventType)) return false;
      if (selectedSector !== "All" && f.sector !== selectedSector) return false;
      if (selectedMarketCap !== "Any" && f.marketCap !== selectedMarketCap) return false;
      return true;
    });
  }, [selectedEvents, selectedSector, selectedMarketCap]);

  const hasFilters =
    selectedEvents.size > 0 || selectedSector !== "All" || selectedMarketCap !== "Any";

  return (
    <div className="flex-1 flex flex-col">
      {/* Nav */}
      <header className="border-b border-zinc-800 bg-zinc-950/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-semibold text-white text-sm tracking-tight">
              SpecialSits<span className="text-blue-400">Digest</span>
            </span>
            <nav className="hidden sm:flex items-center gap-5 text-xs text-zinc-400">
              {["About", "Digests", "Database", "Live Feed", "Pricing"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className={`hover:text-zinc-200 transition-colors ${
                    link === "Live Feed" ? "text-zinc-200 font-medium" : ""
                  }`}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors px-3 py-1.5">
              Sign in
            </button>
            <button className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-3 py-1.5 rounded-md transition-colors">
              Subscribe Free
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto w-full px-4 py-6 flex-1">
        {/* Page title + live status */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold text-white">Live Feed</h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Real-time SEC filings for special situations
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="live-pulse inline-block w-2 h-2 rounded-full bg-green-400" />
            <span>
              Live &middot; Updated{" "}
              <span className="text-zinc-300 font-medium">just now</span>
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-3 mb-6">
          {/* Event type chips */}
          <div className="flex flex-wrap gap-1.5">
            {EVENT_TYPES.map((ev) => {
              const active = selectedEvents.has(ev);
              const colors = EVENT_COLORS[ev];
              return (
                <button
                  key={ev}
                  onClick={() => toggleEvent(ev)}
                  className={`text-xs px-3 py-1 rounded-full border transition-all duration-100 ${
                    active
                      ? `${colors.bg} ${colors.text} border-transparent`
                      : "bg-transparent text-zinc-400 border-zinc-700 hover:border-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {ev}
                </button>
              );
            })}
          </div>

          {/* Sector + MarketCap dropdowns */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-zinc-500">Sector</label>
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value as Sector | "All")}
                className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-md px-2 py-1 focus:outline-none focus:border-zinc-500"
              >
                <option value="All">All</option>
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-zinc-500">Market Cap</label>
              <select
                value={selectedMarketCap}
                onChange={(e) =>
                  setSelectedMarketCap(e.target.value as MarketCap | "Any")
                }
                className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-md px-2 py-1 focus:outline-none focus:border-zinc-500"
              >
                <option value="Any">Any</option>
                {MARKET_CAPS.map((mc) => (
                  <option key={mc} value={mc}>
                    {mc}
                  </option>
                ))}
              </select>
            </div>
            {hasFilters && (
              <button
                onClick={() => {
                  setSelectedEvents(new Set());
                  setSelectedSector("All");
                  setSelectedMarketCap("Any");
                }}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors ml-1"
              >
                Clear filters ×
              </button>
            )}
            <span className="ml-auto text-xs text-zinc-600">
              {filtered.length} filing{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Filing list */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-zinc-600 text-sm">
              No filings match the current filters.
            </div>
          ) : (
            filtered.map((filing) => (
              <FilingCard key={filing.id} filing={filing} />
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-8 py-6 text-center text-xs text-zinc-600">
        <p>© 2026 SpecialSitsDigest. For informational purposes only. Not financial advice.</p>
        <p className="mt-1">
          Data sourced from SEC EDGAR &middot;{" "}
          <a href="#" className="hover:text-zinc-400 transition-colors">
            Contact
          </a>{" "}
          &middot;{" "}
          <a href="#" className="hover:text-zinc-400 transition-colors">
            Disclaimer
          </a>
        </p>
      </footer>
    </div>
  );
}

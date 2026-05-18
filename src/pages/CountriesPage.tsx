import { useState, useEffect, useMemo } from "react";
import type { Country, GeoLocation } from "../types/weather";
import { useCountries } from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import CountryModal from "../components/CountryModal";

const REGIONS = ["all", "Africa", "Americas", "Asia", "Europe", "Oceania"];

interface Props { onViewWeather: (loc: GeoLocation) => void; }

export default function CountriesPage({ onViewWeather }: Props) {
  const { countries, loading, error, fetchByRegion } = useCountries();
  const [selectedRegion,  setSelectedRegion]  = useState("all");
  const [searchQuery,     setSearchQuery]     = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [visibleCount,    setVisibleCount]    = useState(24);

  useEffect(() => { fetchByRegion("all"); }, []);

  function handleRegionChange(region: string) {
    setSelectedRegion(region);
    setVisibleCount(24);
    fetchByRegion(region);
  }

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return countries;
    const q = searchQuery.toLowerCase();
    return countries.filter(c =>
      c.name.common.toLowerCase().includes(q) ||
      c.name.official.toLowerCase().includes(q) ||
      c.capital?.[0]?.toLowerCase().includes(q) ||
      c.cca2.toLowerCase().includes(q)
    );
  }, [countries, searchQuery]);

  function handleViewWeather(country: Country) {
    const loc: GeoLocation = {
      id: Math.random(),
      name: country.name.common,
      country: country.name.common,
      country_code: country.cca2,
      latitude:  country.latlng[0],
      longitude: country.latlng[1],
    };
    setSelectedCountry(null);
    onViewWeather(loc);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-5">

      {/* ── Header ── */}
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 mb-0.5">Countries</h1>
        <p className="text-sm text-zinc-400 mb-4">Explore world countries · REST Countries API</p>

        {/* Search */}
        <div className="flex items-center gap-2.5 bg-white border border-zinc-200 rounded-xl px-4 py-2.5 shadow-xs max-w-sm focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 transition-all">
          <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="flex-1 text-sm text-zinc-800 placeholder-zinc-400 outline-none bg-transparent"
            placeholder="Search country, capital..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setVisibleCount(24); }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="text-zinc-300 hover:text-zinc-500 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* ── Region Tabs ── */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {REGIONS.map(r => (
          <button
            key={r}
            onClick={() => handleRegionChange(r)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedRegion === r
                ? "bg-zinc-900 text-white shadow-sm"
                : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300"
            }`}
          >
            {r === "all" ? "🌍 All" : r}
          </button>
        ))}
      </div>

      {/* ── Count ── */}
      {!loading && (
        <p className="text-xs text-zinc-400">
          Showing <span className="text-zinc-600 font-medium">{Math.min(visibleCount, filtered.length)}</span> of {filtered.length} countries
        </p>
      )}

      {/* ── Loading ── */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-700 rounded-full animate-spin" />
          <p className="text-sm text-zinc-400">Loading countries…</p>
        </div>
      )}

      {/* ── Error ── */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 text-center">
          <p className="text-red-500 text-sm">⚠️ {error}</p>
        </div>
      )}

      {/* ── Grid ── */}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.slice(0, visibleCount).map(country => (
              <CountryCard key={country.cca2} country={country} onClick={() => setSelectedCountry(country)} />
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="flex justify-center pt-2">
              <button
                onClick={() => setVisibleCount(v => v + 24)}
                className="px-6 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-xs"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}

      {/* ── Modal ── */}
      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
          onViewWeather={handleViewWeather}
        />
      )}
    </div>
  );
}

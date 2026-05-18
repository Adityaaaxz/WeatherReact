import { useState, useEffect, useRef } from "react";
import type { GeoLocation } from "../types/weather";

interface Props {
  onSearch: (query: string) => void;
  results: GeoLocation[];
  loading: boolean;
  onSelect: (loc: GeoLocation) => void;
  onClear: () => void;
}

export default function SearchBar({ onSearch, results, loading, onSelect, onClear }: Props) {
  const [query, setQuery] = useState("");
  const [open,  setOpen]  = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (query.length >= 2) { onSearch(query); setOpen(true); }
      else { onClear(); setOpen(false); }
    }, 350);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSelect(loc: GeoLocation) {
    setQuery(`${loc.name}, ${loc.country}`);
    setOpen(false);
    onSelect(loc);
  }

  return (
    <div ref={ref} className="relative w-full max-w-md">
      {/* Input */}
      <div className="flex items-center gap-2.5 bg-white border border-zinc-200 rounded-xl px-4 py-2.5 shadow-xs focus-within:border-zinc-400 focus-within:ring-2 focus-within:ring-zinc-100 transition-all">
        <svg className="w-4 h-4 text-zinc-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          className="flex-1 text-sm text-zinc-800 placeholder-zinc-400 outline-none bg-transparent"
          placeholder="Search city..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
        />
        {loading && (
          <svg className="w-4 h-4 text-zinc-400 animate-spin shrink-0" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        )}
        {query && !loading && (
          <button
            onClick={() => { setQuery(""); onClear(); setOpen(false); }}
            className="text-zinc-300 hover:text-zinc-500 transition-colors shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Dropdown results */}
      {open && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white border border-zinc-200 rounded-xl shadow-lg z-50 overflow-hidden">
          {results.map(loc => (
            <button
              key={loc.id}
              onClick={() => handleSelect(loc)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 transition-colors text-left border-b border-zinc-50 last:border-0"
            >
              <span className="text-base leading-none shrink-0">📍</span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-800 truncate">{loc.name}</p>
                <p className="text-xs text-zinc-400 truncate">{[loc.admin1, loc.country].filter(Boolean).join(", ")}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No results */}
      {open && !loading && results.length === 0 && query.length >= 2 && (
        <div className="absolute top-full mt-2 w-full bg-white border border-zinc-200 rounded-xl shadow-lg z-50 px-4 py-3">
          <p className="text-sm text-zinc-400">No cities found for "<span className="text-zinc-600">{query}</span>"</p>
        </div>
      )}
    </div>
  );
}

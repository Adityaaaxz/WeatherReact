import { useState } from "react";
import type { GeoLocation } from "./types/weather";
import WeatherPage from "./pages/WeatherPage";
import CountriesPage from "./pages/CountriesPage";

type Tab = "weather" | "countries";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("weather");
  const [weatherLocation, setWeatherLocation] = useState<GeoLocation | null>(null);

  function handleViewWeather(loc: GeoLocation) {
    setWeatherLocation(loc);
    setActiveTab("weather");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb]">

      {/* ── Top Nav ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-zinc-900 flex items-center justify-center shadow-sm">
                <span className="text-sm leading-none">🌤</span>
              </div>
              <span className="font-semibold text-zinc-900 text-sm tracking-tight">Atmosfera</span>
            </div>

            {/* Tabs */}
            <nav className="flex items-center bg-zinc-100 rounded-xl p-1 gap-0.5">
              <TabButton active={activeTab === "weather"}   onClick={() => setActiveTab("weather")}   icon="🌤️" label="Weather"   />
              <TabButton active={activeTab === "countries"} onClick={() => setActiveTab("countries")} icon="🌍" label="Countries" />
            </nav>

            {/* Live badge */}
            <div className="hidden sm:flex items-center">
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Live
              </span>
            </div>

          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
        {activeTab === "weather"   && <WeatherPage key={weatherLocation?.id} initialLocation={weatherLocation} />}
        {activeTab === "countries" && <CountriesPage onViewWeather={handleViewWeather} />}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-100 mt-10 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm">🌤</span>
            <span className="text-sm font-medium text-zinc-700">Atmosfera</span>
            <span className="text-xs text-zinc-400">· Weather & World Explorer</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            {[
              { label: "Weather",   href: "https://open-meteo.com" },
              { label: "Countries", href: "https://restcountries.com" },
              { label: "Geocoding", href: "https://open-meteo.com/en/docs/geocoding-api" },
            ].map((l, i) => (
              <span key={l.label} className="flex items-center gap-3">
                {i > 0 && <span>·</span>}
                <a href={l.href} target="_blank" rel="noreferrer"
                   className="hover:text-zinc-600 transition-colors underline underline-offset-2">
                  {l.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}

function TabButton({ active, onClick, icon, label }: {
  active: boolean; onClick: () => void; icon: string; label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
        active
          ? "bg-white text-zinc-900 shadow-sm"
          : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50"
      }`}
    >
      <span className="text-base leading-none">{icon}</span>
      {label}
    </button>
  );
}

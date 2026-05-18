import { useState, useEffect } from "react";
import type { GeoLocation } from "../types/weather";
import { useGeoSearch, useWeather } from "../hooks/useWeather";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";

const DEFAULT_CITIES: Omit<GeoLocation, "id">[] = [
  { name: "Jakarta",  country: "Indonesia",     country_code: "ID", latitude: -6.2088,  longitude: 106.8456  },
  { name: "Tokyo",    country: "Japan",          country_code: "JP", latitude:  35.6762, longitude: 139.6503  },
  { name: "London",   country: "United Kingdom", country_code: "GB", latitude:  51.5074, longitude:  -0.1278  },
  { name: "New York", country: "United States",  country_code: "US", latitude:  40.7128, longitude: -74.006   },
  { name: "Dubai",    country: "UAE",            country_code: "AE", latitude:  25.2048, longitude:  55.2708  },
  { name: "Sydney",   country: "Australia",      country_code: "AU", latitude: -33.8688, longitude: 151.2093  },
];

interface Props { initialLocation?: GeoLocation | null; }

export default function WeatherPage({ initialLocation }: Props) {
  const { results, loading: geoLoading, search, setResults } = useGeoSearch();
  const { data, loading: weatherLoading, error, fetchWeather } = useWeather();
  const [selectedLocation, setSelectedLocation] = useState<GeoLocation | null>(initialLocation ?? null);

  useEffect(() => {
    if (initialLocation) {
      setSelectedLocation(initialLocation);
      fetchWeather(initialLocation.latitude, initialLocation.longitude);
    }
  }, [initialLocation]);

  function handleSelect(loc: GeoLocation) {
    setSelectedLocation(loc);
    fetchWeather(loc.latitude, loc.longitude);
  }

  function handleDefaultCity(city: Omit<GeoLocation, "id">) {
    const loc: GeoLocation = { ...city, id: Math.random() };
    setSelectedLocation(loc);
    fetchWeather(loc.latitude, loc.longitude);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* ── Header ── */}
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 mb-0.5">Weather</h1>
        <p className="text-sm text-zinc-400 mb-4">Real-time forecasts powered by Open-Meteo</p>
        <SearchBar onSearch={search} results={results} loading={geoLoading} onSelect={handleSelect} onClear={() => setResults([])} />
      </div>

      {/* ── Quick Cities ── */}
      {!data && !weatherLoading && (
        <div>
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-3">Popular Cities</p>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_CITIES.map(city => (
              <button
                key={city.name}
                onClick={() => handleDefaultCity(city)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-sm text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 transition-all shadow-xs"
              >
                <span className="text-base leading-none">📍</span>
                {city.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Loading ── */}
      {weatherLoading && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-700 rounded-full animate-spin" />
          <p className="text-sm text-zinc-400">Fetching weather…</p>
        </div>
      )}

      {/* ── Error ── */}
      {error && !weatherLoading && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 text-center">
          <p className="text-red-500 text-sm">⚠️ {error}. Please try again.</p>
        </div>
      )}

      {/* ── Empty state ── */}
      {!data && !weatherLoading && !error && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-16 h-16 rounded-2xl bg-zinc-100 flex items-center justify-center text-3xl">🌍</div>
          <p className="text-zinc-600 text-sm font-medium">Search for a city</p>
          <p className="text-zinc-400 text-xs">or pick a popular city above</p>
        </div>
      )}

      {/* ── Results ── */}
      {data && selectedLocation && !weatherLoading && (
        <div className="space-y-4">
          <WeatherCard data={data} location={selectedLocation} />
          <HourlyForecast data={data} />
          <DailyForecast data={data} />

          <div className="flex items-center justify-center gap-1.5 py-1 text-xs text-zinc-400">
            <span>Data from</span>
            <a href="https://open-meteo.com" target="_blank" rel="noreferrer"
               className="text-zinc-500 hover:text-zinc-800 underline underline-offset-2 transition-colors">
              Open-Meteo
            </a>
            <span className="text-zinc-300">·</span>
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      )}

    </div>
  );
}

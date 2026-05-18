import { useEffect } from "react";
import type { Country } from "../types/weather";

interface Props {
  country: Country;
  onClose: () => void;
  onViewWeather: (country: Country) => void;
}

function formatPop(n: number) {
  return n.toLocaleString();
}

function formatArea(n: number) {
  return `${n.toLocaleString()} km²`;
}

export default function CountryModal({ country, onClose, onViewWeather }: Props) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const langs = country.languages ? Object.values(country.languages).join(", ") : "—";
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol})`)
        .join(", ")
    : "—";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Flag Header */}
        <div className="relative h-52 bg-zinc-100 rounded-t-2xl overflow-hidden">
          <img
            src={country.flags.svg || country.flags.png}
            alt={country.name.common}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full p-2 transition-colors text-white"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-5">
            <h2 className="text-2xl font-bold text-white">{country.name.common}</h2>
            <p className="text-white/70 text-sm">{country.name.official}</p>
          </div>
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Capital", value: country.capital?.[0] ?? "—", icon: "🏛️" },
              { label: "Region", value: `${country.region}${country.subregion ? ` · ${country.subregion}` : ""}`, icon: "🌍" },
              { label: "Population", value: formatPop(country.population), icon: "👥" },
              { label: "Area", value: formatArea(country.area), icon: "📐" },
              { label: "Languages", value: langs, icon: "🗣️" },
              { label: "Currencies", value: currencies, icon: "💰" },
              { label: "Country Code", value: country.cca2, icon: "🔖" },
              { label: "Timezones", value: country.timezones.join(", "), icon: "🕐" },
            ].map((item) => (
              <div key={item.label} className="bg-zinc-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{item.icon}</span>
                  <p className="text-xs text-zinc-400 font-medium">{item.label}</p>
                </div>
                <p className="text-sm font-semibold text-zinc-800 break-words">{item.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => onViewWeather(country)}
            className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white rounded-xl px-5 py-3 text-sm font-semibold transition-colors"
          >
            <span>🌤️</span>
            View Weather in {country.name.common}
          </button>
        </div>
      </div>
    </div>
  );
}

import type { Country } from "../types/weather";

interface Props { country: Country; onClick: () => void; }

function formatPop(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}

export default function CountryCard({ country, onClick }: Props) {
  const lang     = country.languages ? Object.values(country.languages)[0] : "—";
  const currency = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(", ")
    : "—";

  const rows = [
    { label: "Capital",    value: country.capital?.[0] ?? "—" },
    { label: "Population", value: formatPop(country.population) },
    { label: "Language",   value: lang },
    { label: "Currency",   value: currency },
  ];

  return (
    <button
      onClick={onClick}
      className="group bg-white rounded-2xl border border-zinc-200/80 shadow-xs hover:shadow-md hover:border-zinc-300 hover:-translate-y-0.5 transition-all duration-200 text-left overflow-hidden w-full"
    >
      {/* Flag */}
      <div className="relative overflow-hidden h-32 bg-zinc-100">
        <img
          src={country.flags.png}
          alt={country.flags.alt ?? country.name.common}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3">
          <p className="text-white text-sm font-semibold leading-tight drop-shadow">{country.name.common}</p>
          <p className="text-white/60 text-xs mt-0.5">{country.region}{country.subregion ? ` · ${country.subregion}` : ""}</p>
        </div>
      </div>

      {/* Data */}
      <div className="p-3.5 space-y-2">
        {rows.map(r => (
          <div key={r.label} className="flex items-center justify-between gap-2">
            <span className="text-xs text-zinc-400 shrink-0">{r.label}</span>
            <span className="text-xs font-medium text-zinc-700 truncate text-right">{r.value}</span>
          </div>
        ))}
      </div>
    </button>
  );
}

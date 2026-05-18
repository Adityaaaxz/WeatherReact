import type { WeatherData } from "../types/weather";
import type { GeoLocation } from "../types/weather";
import { getWeatherInfo, getWindDirection } from "../utils/weatherCode";

interface Props { data: WeatherData; location: GeoLocation; }

export default function WeatherCard({ data, location }: Props) {
  const c = data.current;
  const info = getWeatherInfo(c.weather_code, c.is_day);

  const stats = [
    { label: "Feels Like",   value: `${Math.round(c.apparent_temperature)}°`,                                  icon: "🌡️" },
    { label: "Humidity",     value: `${c.relative_humidity_2m}%`,                                               icon: "💧" },
    { label: "Wind",         value: `${Math.round(c.wind_speed_10m)} km/h ${getWindDirection(c.wind_direction_10m)}`, icon: "💨" },
    { label: "Pressure",     value: `${Math.round(c.surface_pressure)} hPa`,                                    icon: "📊" },
    { label: "Cloud Cover",  value: `${c.cloud_cover}%`,                                                        icon: "☁️" },
    { label: "UV Index",     value: `${c.uv_index ?? "—"}`,                                                     icon: "🌞" },
    { label: "Visibility",   value: `${((c.visibility ?? 0) / 1000).toFixed(1)} km`,                           icon: "👁️" },
    { label: "Precipitation",value: `${c.precipitation} mm`,                                                    icon: "🌧️" },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-200/60 shadow-sm bg-white">

      {/* ── Hero ── */}
      <div className={`relative bg-gradient-to-br ${info.gradient} px-7 py-7 text-white`}>
        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest opacity-70 mb-1">
              {location.country_code} · {location.country}
            </p>
            <h2 className="text-2xl font-bold leading-tight">{location.name}</h2>
            {location.admin1 && (
              <p className="text-sm opacity-60 mt-0.5">{location.admin1}</p>
            )}
          </div>
          <span className="text-5xl drop-shadow">{info.emoji}</span>
        </div>

        {/* Temp */}
        <div className="flex items-end gap-1">
          <span className="text-6xl font-thin leading-none">{Math.round(c.temperature_2m)}</span>
          <span className="text-2xl font-light mb-1 opacity-80">°C</span>
        </div>
        <p className="text-sm mt-2 opacity-80 font-medium">{info.label}</p>

        {/* Subtle bottom line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      </div>

      {/* ── Stats grid ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-zinc-100">
        {stats.map(s => (
          <div key={s.label} className="flex flex-col items-center justify-center px-4 py-4 gap-1 hover:bg-zinc-50 transition-colors">
            <span className="text-xl leading-none">{s.icon}</span>
            <p className="text-sm font-semibold text-zinc-800 mt-0.5">{s.value}</p>
            <p className="text-xs text-zinc-400">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

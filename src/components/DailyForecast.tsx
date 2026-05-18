import type { WeatherData } from "../types/weather";
import { getWeatherInfo, formatDay, formatTime } from "../utils/weatherCode";

interface Props { data: WeatherData; }

export default function DailyForecast({ data }: Props) {
  const { daily } = data;

  return (
    <div className="bg-white rounded-2xl border border-zinc-200/60 shadow-sm p-5">
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">7-Day Forecast</p>

      <div className="divide-y divide-zinc-50">
        {daily.time.map((t, i) => {
          const info    = getWeatherInfo(daily.weather_code[i]);
          const isToday = i === 0;

          return (
            <div key={t} className="flex items-center gap-4 py-3 hover:bg-zinc-50 -mx-1 px-1 rounded-lg transition-colors cursor-default">

              {/* Day */}
              <div className="w-20 shrink-0">
                <p className={`text-sm font-medium ${isToday ? "text-zinc-900" : "text-zinc-600"}`}>
                  {isToday ? "Today" : formatDay(t)}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  ☀️ {formatTime(daily.sunrise[i])} · 🌙 {formatTime(daily.sunset[i])}
                </p>
              </div>

              {/* Icon + label */}
              <span className="text-xl leading-none shrink-0">{info.emoji}</span>
              <p className="text-xs text-zinc-400 flex-1 hidden sm:block truncate">{info.label}</p>

              {/* Rain */}
              {daily.precipitation_sum[i] > 0 && (
                <span className="text-xs text-blue-400 shrink-0">
                  🌧️ {daily.precipitation_sum[i].toFixed(1)} mm
                </span>
              )}

              {/* Temps */}
              <div className="flex items-center gap-1 shrink-0 ml-auto">
                <span className="text-sm font-semibold text-zinc-800">{Math.round(daily.temperature_2m_max[i])}°</span>
                <span className="text-sm text-zinc-300">/</span>
                <span className="text-sm text-zinc-400">{Math.round(daily.temperature_2m_min[i])}°</span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}

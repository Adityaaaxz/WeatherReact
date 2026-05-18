import type { WeatherData } from "../types/weather";
import { getWeatherInfo, formatHour } from "../utils/weatherCode";

interface Props { data: WeatherData; }

export default function HourlyForecast({ data }: Props) {
  const { hourly } = data;
  const now = new Date();
  const currentIdx = hourly.time.findIndex(t => new Date(t) >= now);
  const startIdx = Math.max(0, currentIdx);

  const sliced = {
    time:                     hourly.time.slice(startIdx, startIdx + 24),
    temperature_2m:           hourly.temperature_2m.slice(startIdx, startIdx + 24),
    precipitation_probability: hourly.precipitation_probability.slice(startIdx, startIdx + 24),
    weather_code:             hourly.weather_code.slice(startIdx, startIdx + 24),
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-200/60 shadow-sm p-5">
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">24-Hour Forecast</p>

      <div className="overflow-x-auto pb-1">
        <div className="flex gap-2 min-w-max">
          {sliced.time.map((t, i) => {
            const info    = getWeatherInfo(sliced.weather_code[i]);
            const isFirst = i === 0;
            const rain    = sliced.precipitation_probability[i];

            return (
              <div
                key={t}
                className={`flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl min-w-[58px] transition-colors cursor-default ${
                  isFirst
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                <p className={`text-[11px] font-medium ${isFirst ? "text-zinc-400" : "text-zinc-400"}`}>
                  {isFirst ? "Now" : formatHour(t)}
                </p>
                <span className="text-lg leading-none">{info.emoji}</span>
                <p className="text-sm font-semibold leading-none">
                  {Math.round(sliced.temperature_2m[i])}°
                </p>
                {rain > 0 && (
                  <p className={`text-[11px] ${isFirst ? "text-blue-300" : "text-blue-400"}`}>
                    {rain}%
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export interface WeatherInfo {
  label: string;
  emoji: string;
  bg: string;
  gradient: string;
}

export function getWeatherInfo(code: number, isDay = 1): WeatherInfo {
  if (code === 0) {
    return isDay
      ? { label: "Clear Sky", emoji: "☀️", bg: "bg-amber-50", gradient: "from-amber-400 to-orange-400" }
      : { label: "Clear Night", emoji: "🌙", bg: "bg-indigo-950", gradient: "from-indigo-900 to-slate-900" };
  }
  if (code <= 2) {
    return isDay
      ? { label: "Partly Cloudy", emoji: "⛅", bg: "bg-sky-50", gradient: "from-sky-400 to-blue-400" }
      : { label: "Partly Cloudy", emoji: "🌤️", bg: "bg-slate-800", gradient: "from-slate-700 to-indigo-800" };
  }
  if (code === 3) return { label: "Overcast", emoji: "☁️", bg: "bg-slate-100", gradient: "from-slate-400 to-zinc-500" };
  if (code <= 49) return { label: "Foggy", emoji: "🌫️", bg: "bg-slate-100", gradient: "from-slate-300 to-slate-500" };
  if (code <= 57) return { label: "Drizzle", emoji: "🌦️", bg: "bg-sky-100", gradient: "from-sky-400 to-blue-500" };
  if (code <= 67) return { label: "Rain", emoji: "🌧️", bg: "bg-blue-100", gradient: "from-blue-500 to-blue-700" };
  if (code <= 77) return { label: "Snow", emoji: "❄️", bg: "bg-slate-50", gradient: "from-sky-200 to-blue-300" };
  if (code <= 82) return { label: "Rain Showers", emoji: "⛈️", bg: "bg-blue-100", gradient: "from-blue-600 to-indigo-700" };
  if (code <= 86) return { label: "Snow Showers", emoji: "🌨️", bg: "bg-slate-50", gradient: "from-slate-300 to-blue-300" };
  if (code <= 99) return { label: "Thunderstorm", emoji: "⛈️", bg: "bg-slate-200", gradient: "from-slate-600 to-slate-900" };
  return { label: "Unknown", emoji: "🌡️", bg: "bg-slate-100", gradient: "from-slate-400 to-slate-500" };
}

export function getWindDirection(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export function formatTime(isoStr: string): string {
  return new Date(isoStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatDay(isoStr: string): string {
  return new Date(isoStr).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
}

export function formatHour(isoStr: string): string {
  return new Date(isoStr).toLocaleTimeString([], { hour: "2-digit", hour12: false });
}

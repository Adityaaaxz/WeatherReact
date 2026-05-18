import { useState, useCallback } from "react";
import type { Country } from "../types/weather";

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,population,region,subregion,flags,cca2,languages,currencies,area,timezones,latlng"
      );
      if (!res.ok) throw new Error("Failed to fetch countries");
      const data: Country[] = await res.json();
      // Sort by population descending
      data.sort((a, b) => b.population - a.population);
      setCountries(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByRegion = useCallback(async (region: string) => {
    setLoading(true);
    setError(null);
    try {
      const url =
        region === "all"
          ? "https://restcountries.com/v3.1/all?fields=name,capital,population,region,subregion,flags,cca2,languages,currencies,area,timezones,latlng"
          : `https://restcountries.com/v3.1/region/${region}?fields=name,capital,population,region,subregion,flags,cca2,languages,currencies,area,timezones,latlng`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch");
      const data: Country[] = await res.json();
      data.sort((a, b) => b.population - a.population);
      setCountries(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  return { countries, loading, error, fetchAll, fetchByRegion };
}

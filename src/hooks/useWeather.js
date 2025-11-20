import { useEffect, useState, useCallback } from "react";
import weatherService from "../services/weatherService";
import { APP_SETTINGS } from "../config";

/**
 * useWeather — OrbitIQ
 *
 * Responsibilities:
 * - Fetch current weather (city or coordinates)
 * - Auto-refresh at intervals
 * - Expose loading + error states
 * - Provide forecast on demand
 */

export default function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshInterval = APP_SETTINGS.REFRESH_INTERVAL_WEATHER;

  /* ---------------------------------------------------
     Fetch weather by coordinates (preferred for accuracy)
  --------------------------------------------------- */
  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    try {
      setLoading(true);
      const data = await weatherService.getWeatherByCoords(lat, lon);
      if (!data) throw new Error("No data received");
      setWeather(data);
      setError(null);
    } catch (err) {
      console.error("Weather hook error:", err);
      setError("Unable to fetch weather");
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------------------------------------------------
     Fetch weather by city (fallback)
  --------------------------------------------------- */
  const fetchWeatherByCity = useCallback(async (city) => {
    try {
      setLoading(true);
      const data = await weatherService.getCurrentWeather(city);
      if (!data) throw new Error("No data received");
      setWeather(data);
      setError(null);
    } catch (err) {
      console.error("Weather hook error:", err);
      setError("Unable to fetch weather");
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------------------------------------------------
     Fetch 5-day forecast
  --------------------------------------------------- */
  const fetchForecast = useCallback(async (city) => {
    try {
      const data = await weatherService.getForecast(city);
      setForecast(data);
    } catch (err) {
      console.error("Forecast error:", err);
      setForecast([]);
    }
  }, []);

  /* ---------------------------------------------------
     Initial & repeating fetch
     Uses default location from config for startup
  --------------------------------------------------- */
  useEffect(() => {
    const { lat, lon } = APP_SETTINGS.DEFAULT_LOCATION;

    // Initial fetch
    fetchWeatherByCoords(lat, lon);
    fetchForecast(APP_SETTINGS.DEFAULT_LOCATION.city);

    // Auto-refresh weather every X seconds
    const interval = setInterval(() => {
      fetchWeatherByCoords(lat, lon);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [fetchWeatherByCoords, fetchForecast, refreshInterval]);

  return {
    weather,
    forecast,
    loading,
    error,
    fetchWeatherByCoords,
    fetchWeatherByCity,
    fetchForecast
  };
}

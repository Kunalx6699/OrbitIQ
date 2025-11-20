import React from "react";
import useWeather from "../../hooks/useWeather";
import Card from "../Common/Card";
import WeatherCard from "./WeatherCard";
import SafetyIndex from "./SafetyIndex";

/**
 * WeatherTab — OrbitIQ
 *
 * Shows:
 * - Current weather (temp, humidity, etc.)
 * - Short 5-day (3hr interval) forecast
 * - Weather safety score
 */

export default function WeatherTab() {
  const { weather, forecast, loading, error } = useWeather();

  return (
    <div className="space-y-6 orbit-fade-in">
      <h1 className="text-2xl font-semibold text-orbit-700">Weather</h1>
      <p className="text-gray-600">
        Real-time conditions and atmospheric safety indicators.
      </p>

      {/* Error */}
      {error && <p className="text-red-600">{error}</p>}

      {/* Current Weather */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-3">Current Weather</h2>

        {loading ? (
          <p className="text-gray-500">Loading weather data...</p>
        ) : weather ? (
          <WeatherCard data={weather} />
        ) : (
          <p className="text-gray-500">No weather data available</p>
        )}
      </Card>

      {/* Safety Index */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-3">
          Weather Safety Index
        </h2>

        {weather ? (
          <SafetyIndex weather={weather} />
        ) : (
          <p className="text-gray-500">No data available</p>
        )}
      </Card>

      {/* Forecast */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-3">Forecast</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {forecast.length > 0 ? (
            forecast.slice(0, 5).map((f, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-gray-700 p-3 bg-white/70 rounded-xl shadow-sm border"
              >
                <span className="text-sm font-medium">
                  {new Date(f.dt * 1000).toLocaleDateString("en-IN", {
                    weekday: "short"
                  })}
                </span>
                <span className="text-lg font-semibold">
                  {Math.round(f.main.temp)}°C
                </span>
                <span className="text-xs">{f.weather[0].main}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No forecast data available.</p>
          )}
        </div>
      </Card>
    </div>
  );
}

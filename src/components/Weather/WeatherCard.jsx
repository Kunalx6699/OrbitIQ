import React from "react";

/**
 * WeatherCard — OrbitIQ
 *
 * Props:
 *   data = {
 *     temp,
 *     feelsLike,
 *     condition,
 *     description,
 *     humidity,
 *     pressure,
 *     visibility,
 *     windSpeed,
 *     city,
 *     icon
 *   }
 */

export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between">
      {/* Left — Temperature & Condition */}
      <div className="space-y-2">
        <h3 className="text-3xl font-semibold text-orbit-700">
          {data.temp}°C
        </h3>

        <p className="text-gray-700 capitalize text-lg">
          {data.description}
        </p>

        <p className="text-gray-500 text-sm">{data.city}</p>
      </div>

      {/* Right — Details */}
      <div className="mt-4 sm:mt-0 grid grid-cols-2 gap-4 text-gray-600 text-sm">
        <div>
          <span className="font-medium">Feels Like:</span> {data.feelsLike}°C
        </div>

        <div>
          <span className="font-medium">Humidity:</span> {data.humidity}%
        </div>

        <div>
          <span className="font-medium">Pressure:</span> {data.pressure} hPa
        </div>

        <div>
          <span className="font-medium">Visibility:</span> {data.visibility} km
        </div>

        <div>
          <span className="font-medium">Wind Speed:</span> {data.windSpeed} km/h
        </div>
      </div>
    </div>
  );
}

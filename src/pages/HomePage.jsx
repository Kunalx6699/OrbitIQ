import React from "react";
import useNavigation from "../hooks/useNavigation";
import Card from "../components/Common/Card";

/**
 * HomePage — OrbitIQ
 *
 * Quick overview dashboard:
 * - Weather summary
 * - GPS signal strength
 * - Satellite count
 * - Shortcuts to major tabs
 */

export default function HomePage() {
  const {
    weather,
    satellites,
    gpsStatus,
    weatherLoading,
    satLoading
  } = useNavigation();

  const gps = gpsStatus();
  const satelliteCount = satellites.length;

  return (
    <div className="space-y-6 orbit-fade-in">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-orbit-700">
        Welcome to OrbitIQ
      </h1>
      <p className="text-gray-600">
        A satellite-powered navigation system combining real-time weather,
        orbital tracking, and intelligent routing.
      </p>

      {/* Grid Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Weather Summary */}
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-2">Weather</h2>

          {weatherLoading ? (
            <p className="text-gray-500">Loading...</p>
          ) : weather ? (
            <div className="space-y-1">
              <p className="text-3xl font-semibold">{weather.temp}°C</p>
              <p className="text-gray-700 capitalize">{weather.description}</p>
              <p className="text-gray-500">{weather.city}</p>
            </div>
          ) : (
            <p className="text-gray-500">No weather data</p>
          )}
        </Card>

        {/* GPS Status */}
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-2">GPS Status</h2>

          <div className="flex items-center space-x-3">
            <div className="flex space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-5 rounded-sm ${
                    i < gps.bars ? "bg-orbit-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <span className="text-gray-700 font-medium">{gps.accuracy}</span>
          </div>
        </Card>

        {/* Satellites Above */}
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-2">
            Satellites Above
          </h2>

          {satLoading ? (
            <p className="text-gray-500">Loading...</p>
          ) : (
            <p className="text-gray-700 text-3xl font-semibold">
              {satelliteCount}
            </p>
          )}

          <p className="text-gray-500 text-sm">Real-time orbital tracking</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0 })}
          className="orbit-card p-4 hover:shadow-md transition"
        >
          <h3 className="text-lg font-medium text-orbit-700">Navigation</h3>
          <p className="text-gray-500 text-sm">
            Plan routes with weather & satellite awareness.
          </p>
        </a>

        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0 })}
          className="orbit-card p-4 hover:shadow-md transition"
        >
          <h3 className="text-lg font-medium text-orbit-700">Satellites</h3>
          <p className="text-gray-500 text-sm">
            Explore real-time orbits & passes.
          </p>
        </a>

        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0 })}
          className="orbit-card p-4 hover:shadow-md transition"
        >
          <h3 className="text-lg font-medium text-orbit-700">Weather</h3>
          <p className="text-gray-500 text-sm">
            Track weather & safety indicators.
          </p>
        </a>
      </div>
    </div>
  );
}

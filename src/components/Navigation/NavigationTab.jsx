import React from "react";
import useNavigation from "../../hooks/useNavigation";
import Card from "../Common/Card";
import RouteCalculator from "./RouteCalculator";
import GPSStatus from "./GPSStatus";

/**
 * NavigationTab — OrbitIQ
 *
 * Provides:
 * - Route calculation UI (uses RouteCalculator.jsx)
 * - Safety assessment
 * - GPS accuracy indicator
 * - Route summary (distance, ETA, traffic, tolls, fuel, waypoints)
 */

export default function NavigationTab() {
  const {
    route,
    loadingRoute,
    routeError,
    assessSafety,
    gpsStatus
  } = useNavigation();

  const safety = assessSafety();
  const gps = gpsStatus();

  return (
    <div className="space-y-6 orbit-fade-in">
      <h1 className="text-2xl font-semibold text-orbit-700">Navigation</h1>
      <p className="text-gray-600">
        Calculate routes with real-time weather, satellite coverage,
        and traffic-aware safety scoring.
      </p>

      {/* ----------------------------- */}
      {/* Route Calculator */}
      {/* ----------------------------- */}
      <Card>
        <RouteCalculator />
      </Card>

      {/* ----------------------------- */}
      {/* GPS + Safety */}
      {/* ----------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* GPS */}
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-2">
            GPS Accuracy
          </h2>
          <GPSStatus gps={gps} />
        </Card>

        {/* Safety */}
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-2">
            Safety Assessment
          </h2>

          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold">{safety.level}</span>
            <span
              className={`text-2xl font-bold ${
                safety.score >= 80
                  ? "text-green-600"
                  : safety.score >= 60
                  ? "text-yellow-500"
                  : "text-red-600"
              }`}
            >
              {safety.score}
            </span>
          </div>

          <p className="text-gray-500 text-sm mt-1">
            Based on weather, satellite visibility, and traffic.
          </p>
        </Card>
      </div>

      {/* ----------------------------- */}
      {/* Route Summary */}
      {/* ----------------------------- */}
      {route && (
        <Card>
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Route Summary
          </h2>

          {loadingRoute ? (
            <p className="text-gray-500">Calculating route...</p>
          ) : routeError ? (
            <p className="text-red-600">{routeError}</p>
          ) : (
            <div className="space-y-4">

              {/* Distance + Duration */}
              <div className="flex justify-between text-gray-700">
                <span>Distance:</span>
                <span className="font-medium">{route.distance} km</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span>Estimated Duration:</span>
                <span className="font-medium">{route.duration} min</span>
              </div>

              {/* Traffic */}
              <div className="flex justify-between text-gray-700">
                <span>Traffic:</span>
                <span className="font-medium">{route.traffic}</span>
              </div>

              {/* Fuel */}
              <div className="flex justify-between text-gray-700">
                <span>Fuel Estimate:</span>
                <span className="font-medium">{route.fuel} L</span>
              </div>

              {/* Tolls */}
              <div className="flex justify-between text-gray-700">
                <span>Toll Cost:</span>
                <span className="font-medium">₹{route.toll}</span>
              </div>

              {/* Traffic Delay */}
              <div className="flex justify-between text-gray-700">
                <span>Traffic Delay:</span>
                <span className="font-medium">{route.trafficDelay} min</span>
              </div>

              {/* Waypoints */}
              <div className="mt-4">
                <h3 className="font-medium text-gray-700 mb-2">Waypoints</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  {route.waypoints.map((w, idx) => (
                    <li key={idx}>
                      {idx + 1}. {w.instruction}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

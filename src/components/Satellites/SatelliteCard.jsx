import React from "react";
import Card from "../Common/Card";

/**
 * SatelliteCard — OrbitIQ
 *
 * Displays:
 * - Satellite name
 * - Type (Navigation, Weather, Communication…)
 * - Altitude
 * - "View Details" button
 *
 * Parent handles click action via onSelect()
 */

export default function SatelliteCard({ satellite, onSelect }) {
  return (
    <Card className="cursor-pointer hover:shadow-md transition" onClick={onSelect}>
      <h3 classname="text-lg font-semibold text-orbit-700">
        {satellite.name}
      </h3>

      <div className="mt-2 space-y-1 text-gray-600 text-sm">
        <p>
          <span className="font-medium">Type:</span> {satellite.type}
        </p>

        <p>
          <span className="font-medium">Altitude:</span> {Math.round(satellite.alt)} km
        </p>

        {satellite.launchDate && (
          <p>
            <span className="font-medium">Launch:</span> {satellite.launchDate}
          </p>
        )}
      </div>

      <button
        onClick={onSelect}
        className="mt-3 orbit-btn text-sm w-full"
      >
        View Details
      </button>
    </Card>
  );
}

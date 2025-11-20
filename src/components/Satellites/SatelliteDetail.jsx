import React, { useEffect, useState } from "react";

/**
 * SatelliteDetail — OrbitIQ
 *
 * Props:
 *  - satellite: object (selected satellite)
 *  - positions: array (real-time positions)
 *  - fetchVisualPasses(id, lat, lon)
 *  - fetchRadioPasses(id, lat, lon)
 *  - onClose()
 */

export default function SatelliteDetail({
  satellite,
  positions,
  fetchVisualPasses,
  fetchRadioPasses,
  onClose
}) {
  const [visualPasses, setVisualPasses] = useState([]);
  const [radioPasses, setRadioPasses] = useState([]);

  useEffect(() => {
    if (!satellite) return;

    const lat = satellite.lat;
    const lon = satellite.lon;

    // Fetch passes
    fetchVisualPasses(satellite.id, lat, lon).then(setVisualPasses);
    fetchRadioPasses(satellite.id, lat, lon).then(setRadioPasses);
  }, [satellite, fetchVisualPasses, fetchRadioPasses]);

  return (
    <div className="space-y-6 orbit-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-orbit-700">
          {satellite.name}
        </h2>

        <button
          onClick={onClose}
          className="text-red-600 font-medium hover:text-red-700"
        >
          ✕ Close
        </button>
      </div>

      {/* Basic Info */}
      <div className="text-gray-600">
        <p>
          <span className="font-medium">Type:</span> {satellite.type}
        </p>
        <p>
          <span className="font-medium">Altitude:</span>{" "}
          {Math.round(satellite.alt)} km
        </p>
        {satellite.launchDate && (
          <p>
            <span className="font-medium">Launch Date:</span>{" "}
            {satellite.launchDate}
          </p>
        )}
      </div>

      {/* Positions */}
      <div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">
          Latest Position
        </h3>

        {positions.length > 0 ? (
          <div className="space-y-1 text-gray-600">
            <p>
              <span className="font-medium">Latitude:</span>{" "}
              {positions[0].satlatitude.toFixed(3)}
            </p>
            <p>
              <span className="font-medium">Longitude:</span>{" "}
              {positions[0].satlongitude.toFixed(3)}
            </p>
            <p>
              <span className="font-medium">Altitude:</span>{" "}
              {positions[0].sataltitude.toFixed(2)} km
            </p>
          </div>
        ) : (
          <p className="text-gray-500">Loading position data...</p>
        )}
      </div>

      {/* Visual Passes */}
      <div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">
          Visual Passes
        </h3>

        {visualPasses.length > 0 ? (
          <ul className="space-y-1 text-gray-600">
            {visualPasses.map((p, idx) => (
              <li key={idx}>
                <span className="font-medium">Start:</span>{" "}
                {new Date(p.startUTC * 1000).toLocaleString()} <br />
                <span className="font-medium">End:</span>{" "}
                {new Date(p.endUTC * 1000).toLocaleString()}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No visual passes found.</p>
        )}
      </div>

      {/* Radio Passes */}
      <div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">
          Radio Passes
        </h3>

        {radioPasses.length > 0 ? (
          <ul className="space-y-1 text-gray-600">
            {radioPasses.map((p, idx) => (
              <li key={idx}>
                <span className="font-medium">Start:</span>{" "}
                {new Date(p.startUTC * 1000).toLocaleString()} <br />
                <span className="font-medium">End:</span>{" "}
                {new Date(p.endUTC * 1000).toLocaleString()}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No radio passes found.</p>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import useSatellites from "../../hooks/useSatellites";
import Card from "../Common/Card";
import SatelliteCard from "./SatelliteCard";
import SatelliteDetail from "./SatelliteDetail";

/**
 * SatellitesTab — OrbitIQ
 *
 * Shows:
 * - Satellites currently above the default location
 * - Real-time orbit/position updates
 * - Ability to select a satellite and view detailed info:
 *    • positions
 *    • visual passes
 *    • radio passes
 *    • orbit parameters
 */

export default function SatellitesTab() {
  const {
    satellites,
    positions,
    satLoading,
    satError,
    fetchSatellitePositions,
    fetchVisualPasses,
    fetchRadioPasses
  } = useSatellites();

  const [selectedSat, setSelectedSat] = useState(null);

  return (
    <div className="space-y-6 orbit-fade-in">
      <h1 className="text-2xl font-semibold text-orbit-700">Satellites</h1>
      <p className="text-gray-600">
        Real-time tracking of satellites currently above your location.
      </p>

      {/* Error */}
      {satError && <p className="text-red-600">{satError}</p>}

      {/* Loading */}
      {satLoading && (
        <p className="text-gray-500">Loading satellite data...</p>
      )}

      {/* Satellite List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {satellites.map((sat) => (
          <SatelliteCard
            key={sat.id}
            satellite={sat}
            onSelect={() => {
              setSelectedSat(sat);

              // Pre-fetch advanced info
              fetchSatellitePositions(sat.id, sat.lat, sat.lon);
            }}
          />
        ))}
      </div>

      {/* Selected Satellite Detail */}
      {selectedSat && (
        <Card>
          <SatelliteDetail
            satellite={selectedSat}
            positions={positions[selectedSat.id] || []}
            fetchVisualPasses={fetchVisualPasses}
            fetchRadioPasses={fetchRadioPasses}
            onClose={() => setSelectedSat(null)}
          />
        </Card>
      )}
    </div>
  );
}

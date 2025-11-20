import { useEffect, useState, useCallback } from "react";
import satelliteService from "../services/satelliteService";
import { APP_SETTINGS } from "../config";

/**
 * useSatellites — OrbitIQ
 *
 * Responsibilities:
 * - Fetch satellites above the user's location
 * - Fetch real-time satellite positions
 * - Auto-refresh at intervals
 * - Support detailed satellite views (visual/radio passes)
 * - Provide loading/error states
 */

export default function useSatellites() {
  const [satellites, setSatellites] = useState([]);
  const [positions, setPositions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshInterval = APP_SETTINGS.REFRESH_INTERVAL_SATELLITES;

  /* -------------------------------------------------------
     Fetch satellites currently above {lat, lon}
  ------------------------------------------------------- */
  const fetchSatellitesAbove = useCallback(async (lat, lon) => {
    try {
      setLoading(true);
      const data = await satelliteService.getSatellitesAbove(lat, lon);

      if (!data) throw new Error("No satellites received");

      setSatellites(data);
      setError(null);
    } catch (err) {
      console.error("Satellite hook error:", err);
      setError("Unable to fetch satellites");
    } finally {
      setLoading(false);
    }
  }, []);

  /* -------------------------------------------------------
     Fetch positions for a given satellite ID
  ------------------------------------------------------- */
  const fetchSatellitePositions = useCallback(
    async (noradId, lat, lon, alt = 0) => {
      try {
        const posData = await satelliteService.getSatellitePositions(
          noradId,
          lat,
          lon,
          alt,
          10
        );

        setPositions((prev) => ({
          ...prev,
          [noradId]: posData.positions || []
        }));
      } catch (err) {
        console.error("Position error:", err);
      }
    },
    []
  );

  /* -------------------------------------------------------
     Fetch visual passes for satellite detail view
  ------------------------------------------------------- */
  const fetchVisualPasses = useCallback(
    async (noradId, lat, lon, days = 1) => {
      return await satelliteService.getVisualPasses(noradId, lat, lon, 0, days);
    },
    []
  );

  /* -------------------------------------------------------
     Fetch radio passes
  ------------------------------------------------------- */
  const fetchRadioPasses = useCallback(
    async (noradId, lat, lon, days = 1) => {
      return await satelliteService.getRadioPasses(noradId, lat, lon, 0, days);
    },
    []
  );

  /* -------------------------------------------------------
     Initial + periodic fetch
  ------------------------------------------------------- */
  useEffect(() => {
    const { lat, lon } = APP_SETTINGS.DEFAULT_LOCATION;

    // Initial fetch of satellites
    fetchSatellitesAbove(lat, lon);

    // Periodically update satellites + positions
    const interval = setInterval(() => {
      fetchSatellitesAbove(lat, lon);

      // Update positions for each satellite
      satellites.forEach((sat) => {
        fetchSatellitePositions(sat.id, lat, lon);
      });
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [
    fetchSatellitesAbove,
    fetchSatellitePositions,
    refreshInterval,
    satellites
  ]);

  return {
    satellites,
    positions,
    loading,
    error,
    fetchSatellitesAbove,
    fetchSatellitePositions,
    fetchVisualPasses,
    fetchRadioPasses
  };
}

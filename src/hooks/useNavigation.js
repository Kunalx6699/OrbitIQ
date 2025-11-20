import { useCallback, useEffect, useState } from "react";
import navigationService from "../services/navigationService";
import trafficService from "../services/trafficService";
import { APP_SETTINGS } from "../config";
import useWeather from "./useWeather";
import useSatellites from "./useSatellites";

/**
 * useNavigation — OrbitIQ Core Hook
 *
 * Responsibilities:
 * - Combine weather + satellites + routing + traffic
 * - Provide route calculation API
 * - Provide navigation safety scoring
 * - Provide real-time GPS-like satellite signal status
 * - Expose all high-level navigation data to UI
 */

export default function useNavigation() {
  // Weather (from Step 12)
  const {
    weather,
    forecast,
    loading: weatherLoading,
    error: weatherError,
    fetchForecast
  } = useWeather();

  // Satellites (from Step 13)
  const {
    satellites,
    positions,
    loading: satLoading,
    error: satError,
    fetchSatellitePositions
  } = useSatellites();

  // Navigation state
  const [route, setRoute] = useState(null);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [routeError, setRouteError] = useState(null);

  /* ----------------------------------------------------------
     Calculate route between origin & destination
  ---------------------------------------------------------- */
  const calculateRoute = useCallback(
    async (origin, destination, preferences = {}) => {
      try {
        setLoadingRoute(true);
        setRouteError(null);

        const data = await navigationService.calculateRoute(
          origin,
          destination,
          preferences
        );

        // Get traffic impact
        const trafficData = trafficService.getTrafficDelay(data.distance);

        // Attach traffic to route
        const enriched = {
          ...data,
          traffic: trafficData.traffic,
          trafficDelay: trafficData.delay
        };

        setRoute(enriched);
        return enriched;
      } catch (err) {
        console.error("Route error:", err);
        setRouteError("Unable to calculate route");
        return null;
      } finally {
        setLoadingRoute(false);
      }
    },
    []
  );

  /* ----------------------------------------------------------
     Safety Assessment (Weather + Satellites + Traffic)
  ---------------------------------------------------------- */
  const assessSafety = useCallback(() => {
    if (!weather || satellites.length === 0) {
      return { level: "Unknown", score: 0 };
    }

    return navigationService.assessSafety(weather, satellites);
  }, [weather, satellites]);

  /* ----------------------------------------------------------
     GPS Signal Strength Simulation
     Based on number of navigation satellites visible
  ---------------------------------------------------------- */
  const gpsStatus = useCallback(() => {
    if (satellites.length === 0) {
      return { accuracy: "Low", bars: 1 };
    }

    // Count navigation satellites (mock: all are nav for now)
    const navCount = satellites.length;

    if (navCount >= 8) return { accuracy: "Excellent", bars: 5 };
    if (navCount >= 6) return { accuracy: "Good", bars: 4 };
    if (navCount >= 4) return { accuracy: "Moderate", bars: 3 };
    if (navCount >= 2) return { accuracy: "Weak", bars: 2 };

    return { accuracy: "Low", bars: 1 };
  }, [satellites]);

  /* ----------------------------------------------------------
     Auto-Fetch Extra Weather Forecast for Navigation Planning
  ---------------------------------------------------------- */
  useEffect(() => {
    if (weather?.city) {
      fetchForecast(weather.city);
    }
  }, [weather, fetchForecast]);

  return {
    // Weather
    weather,
    forecast,
    weatherLoading,
    weatherError,

    // Satellites
    satellites,
    positions,
    satLoading,
    satError,
    fetchSatellitePositions,

    // Navigation
    route,
    routeError,
    loadingRoute,
    calculateRoute,

    // Safety & GPS
    assessSafety,
    gpsStatus
  };
}

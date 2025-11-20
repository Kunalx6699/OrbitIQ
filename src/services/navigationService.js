import { APP_SETTINGS } from "../config";

/**
 * NavigationService — OrbitIQ
 *
 * Responsibilities:
 * - Calculate route distance (mock engine)
 * - Generate estimated travel duration
 * - Simulate tolls, fuel cost, and traffic levels
 * - Generate waypoints (simple linear approximation)
 * - Provide navigation safety scoring based on weather + satellites
 *
 * Note:
 * This service is intentionally lightweight until Mapbox/OSRM integration.
 */

class NavigationService {
  /* ---------------------------------------------
     ROUTE CALCULATION (Mock Logic)
     For production: integrate Mapbox/OSRM
  --------------------------------------------- */
  async calculateRoute(origin, destination, preferences = {}) {
    // Simulate async behavior
    return new Promise((resolve) => {
      setTimeout(() => {
        const distance = this._estimateDistance(origin, destination);
        const duration = this._estimateDuration(distance, preferences);
        const traffic = this._trafficLevel();
        const fuel = this._fuelEstimate(distance);
        const toll = this._tollEstimate(distance);
        const waypoints = this._generateWaypoints(origin, destination);

        resolve({
          distance,
          duration,
          traffic,
          fuel,
          toll,
          waypoints,
          raw: { origin, destination }
        });
      }, 500);
    });
  }

  /* ---------------------------------------------
     DISTANCE ESTIMATION (Simple Mock)
  --------------------------------------------- */
  _estimateDistance(origin, destination) {
    // Randomized mock for demo — replaced later by real routing engine
    return Math.floor(Math.random() * 50) + 10; // km
  }

  /* ---------------------------------------------
     DURATION (based on traffic + preference)
  --------------------------------------------- */
  _estimateDuration(distance, preferences) {
    const baseSpeed = preferences.avoidHighways ? 50 : 70;
    const trafficMultiplier =
      Math.random() < 0.33 ? 1.2 : Math.random() < 0.66 ? 1.4 : 1.7;

    return Math.round((distance / baseSpeed) * 60 * trafficMultiplier); // minutes
  }

  /* ---------------------------------------------
     TRAFFIC LEVEL SIMULATION
  --------------------------------------------- */
  _trafficLevel() {
    const levels = ["Low", "Moderate", "Heavy"];
    return levels[Math.floor(Math.random() * levels.length)];
  }

  /* ---------------------------------------------
     FUEL ESTIMATE
  --------------------------------------------- */
  _fuelEstimate(distance) {
    return (distance * 0.08).toFixed(2); // liters (approx)
  }

  /* ---------------------------------------------
     TOLL COST ESTIMATE
  --------------------------------------------- */
  _tollEstimate(distance) {
    return Math.round(distance * 0.05) + 5; // ₹ rough estimation
  }

  /* ---------------------------------------------
     WAYPOINT GENERATION (Simple)
  --------------------------------------------- */
  _generateWaypoints(origin, destination) {
    return Array.from({ length: 5 }).map((_, i) => ({
      lat: origin.lat + (destination.lat - origin.lat) * (i / 4),
      lon: origin.lon + (destination.lon - origin.lon) * (i / 4),
      instruction: `Continue for ${Math.floor(Math.random() * 8 + 3)} km`
    }));
  }

  /* ---------------------------------------------
     SAFETY SCORING (Weather + Satellites)
  --------------------------------------------- */
  assessSafety(weather, satellites) {
    let score = 100;

    // Weather impact
    if (!weather || !satellites) return { level: "Unknown", score: 0 };

    if (weather.condition === "Stormy") score -= 30;
    if (weather.condition === "Rainy") score -= 15;
    if (weather.visibility < 5) score -= 10;
    if (weather.windSpeed > 45) score -= 15;

    // Satellite coverage
    const navCount = satellites.filter((s) => s.type === "Navigation").length;
    if (navCount < 4) score -= 15;

    const level =
      score >= 80 ? "Safe" : score >= 60 ? "Moderate" : "Caution";

    return { score, level };
  }
}

export default new NavigationService();

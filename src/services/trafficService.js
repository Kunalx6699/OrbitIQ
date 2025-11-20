/**
 * trafficService.js — OrbitIQ
 *
 * Lightweight traffic simulation engine.
 * Provides:
 * - Current traffic level
 * - Delay estimations
 * - Safety impact
 *
 * This is intentionally simple until real traffic APIs are integrated.
 */

class TrafficService {
  constructor() {
    this.levels = ["Low", "Moderate", "Heavy"];
  }

  /* ---------------------------------------------
     Returns "Low", "Moderate", or "Heavy"
  --------------------------------------------- */
  getTrafficLevel() {
    const idx = Math.floor(Math.random() * this.levels.length);
    return this.levels[idx];
  }

  /* ---------------------------------------------
     Delay estimation based on traffic level
     Output: minutes of delay
  --------------------------------------------- */
  getTrafficDelay(distanceKm) {
    const traffic = this.getTrafficLevel();

    switch (traffic) {
      case "Low":
        return { traffic, delay: Math.round(distanceKm * 0.2) }; // minor
      case "Moderate":
        return { traffic, delay: Math.round(distanceKm * 0.6) }; // noticeable
      case "Heavy":
        return { traffic, delay: Math.round(distanceKm * 1.2) }; // major
      default:
        return { traffic: "Unknown", delay: 0 };
    }
  }

  /* ---------------------------------------------
     Traffic risk level for safety scoring
  --------------------------------------------- */
  safetyImpact(trafficLevel) {
    if (trafficLevel === "Heavy") return -20;
    if (trafficLevel === "Moderate") return -10;
    return 0;
  }
}

export default new TrafficService();

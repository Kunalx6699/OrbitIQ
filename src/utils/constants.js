/**
 * constants.js — OrbitIQ
 *
 * Global constant definitions for:
 * - Weather conditions
 * - GPS signal levels
 * - Traffic categories
 * - Satellite categories
 * - UI + App constants
 */

export const WEATHER_TYPES = {
  CLEAR: "Clear",
  CLOUDY: "Cloudy",
  PARTLY_CLOUDY: "Partly Cloudy",
  RAIN: "Rain",
  STORM: "Storm",
  FOG: "Fog",
  SNOW: "Snow"
};

export const GPS_SIGNAL = {
  EXCELLENT: { label: "Excellent", bars: 5 },
  GOOD: { label: "Good", bars: 4 },
  MODERATE: { label: "Moderate", bars: 3 },
  WEAK: { label: "Weak", bars: 2 },
  LOW: { label: "Low", bars: 1 }
};

export const TRAFFIC_LEVELS = {
  LOW: "Low",
  MODERATE: "Moderate",
  HEAVY: "Heavy"
};

export const SATELLITE_CATEGORIES = {
  NAVIGATION: "Navigation",
  WEATHER: "Weather",
  COMMUNICATION: "Communication",
  RESEARCH: "Research",
  SPACE_STATION: "Space Station"
};

export const ROUTE_PREFERENCES = {
  AVOID_HIGHWAYS: "avoidHighways"
};

export const UI = {
  CARD_RADIUS: "rounded-2xl",
  CARD_SHADOW: "shadow-sm",
  TRANSITION: "transition-all duration-150"
};

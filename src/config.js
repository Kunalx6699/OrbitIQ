/**
 * config.js — OrbitIQ Global Configuration
 *
 * Centralized configuration for:
 * - API Keys
 * - Base URLs
 * - Default application settings
 * - Refresh intervals
 * - Satellite categories
 * - Units and constants
 *
 * NOTE:
 * API keys should be injected via environment variables (.env)
 * and not committed to version control.
 */

export const API_CONFIG = {
  WEATHER_API_KEY: process.env.REACT_APP_WEATHER_API_KEY || "",
  WEATHER_BASE_URL: "https://api.openweathermap.org/data/2.5",

  SATELLITE_API_KEY: process.env.REACT_APP_N2YO_API_KEY || "",
  SATELLITE_BASE_URL: "https://api.n2yo.com/rest/v1/satellite",

  MAPBOX_API_KEY: process.env.REACT_APP_MAPBOX_API_KEY || "", // optional future use
};

export const APP_SETTINGS = {
  DEFAULT_LOCATION: {
    lat: 28.6139,
    lon: 77.2090,
    city: "New Delhi",
  },

  REFRESH_INTERVAL_WEATHER: 30000, // 30s
  REFRESH_INTERVAL_SATELLITES: 5000, // 5s
  REFRESH_INTERVAL_NAVIGATION: 10000, // 10s

  MAX_ROUTES: 3,
  UNITS: "metric", // 'metric' or 'imperial'
};

export const SATELLITE_TYPES = {
  NAVIGATION: "Navigation",
  WEATHER: "Weather",
  COMMUNICATION: "Communication",
  RESEARCH: "Research",
  SPACE_STATION: "Space Station",
};

export const WEATHER_CONDITIONS = {
  CLEAR: "Clear",
  CLOUDY: "Cloudy",
  PARTLY_CLOUDY: "Partly Cloudy",
  RAINY: "Rainy",
  STORMY: "Stormy",
  SNOWY: "Snowy",
  FOGGY: "Foggy",
};

export const TAB_ORDER = [
  "home",
  "navigation",
  "satellites",
  "weather",
  "settings",
];

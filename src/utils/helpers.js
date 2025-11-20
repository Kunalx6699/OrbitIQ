/**
 * helpers.js — OrbitIQ
 *
 * Reusable helper functions for formatting,
 * validation, math utilities, and safe parsing.
 */

/* -------------------------------------------------------
   NUMBER + UNIT FORMATTERS
------------------------------------------------------- */

export function formatDistance(km) {
  if (km == null) return "-";
  return `${km.toFixed(1)} km`;
}

export function formatDuration(mins) {
  if (mins == null) return "-";
  if (mins < 60) return `${mins} min`;

  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

export function formatTemperature(celsius) {
  if (celsius == null) return "-";
  return `${Math.round(celsius)}°C`;
}

export function formatSpeed(kmh) {
  if (kmh == null) return "-";
  return `${Math.round(kmh)} km/h`;
}

/* -------------------------------------------------------
   DATE FORMATTERS
------------------------------------------------------- */

export function formatDate(ts) {
  if (!ts) return "-";
  return new Date(ts * 1000).toLocaleString("en-IN");
}

export function formatDay(ts) {
  if (!ts) return "-";
  return new Date(ts * 1000).toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

/* -------------------------------------------------------
   COORDINATE UTILITIES
------------------------------------------------------- */

export function isValidCoordinate(value) {
  const num = parseFloat(value);
  return !isNaN(num) && num >= -180 && num <= 180;
}

export function clampCoordinate(value) {
  let num = parseFloat(value);
  if (isNaN(num)) num = 0;

  return Math.max(-180, Math.min(180, num));
}

/* -------------------------------------------------------
   OBJECT UTILITIES
------------------------------------------------------- */

export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function mergeObjects(base, updates) {
  return { ...base, ...updates };
}

/* -------------------------------------------------------
   SAFE PARSING
------------------------------------------------------- */

export function safeNumber(val, fallback = 0) {
  const n = parseFloat(val);
  return isNaN(n) ? fallback : n;
}

/* -------------------------------------------------------
   MISC HELPERS
------------------------------------------------------- */

export function randomId(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).substring(2, 10)}`;
}

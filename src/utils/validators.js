/**
 * validators.js — OrbitIQ
 *
 * Shared validation utilities for:
 * - Coordinates (lat/lon)
 * - Numeric fields
 * - Required input
 * - Generic form checks
 */

/* -------------------------------------------------------
   BASIC VALIDATORS
------------------------------------------------------- */

export function isRequired(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

export function isNumber(value) {
  return !isNaN(parseFloat(value)) && isFinite(value);
}

export function isPositiveNumber(value) {
  const n = parseFloat(value);
  return isNumber(value) && n > 0;
}

export function isNonNegativeNumber(value) {
  const n = parseFloat(value);
  return isNumber(value) && n >= 0;
}

/* -------------------------------------------------------
   COORDINATE VALIDATION
------------------------------------------------------- */

export function isValidLatitude(lat) {
  const n = parseFloat(lat);
  return isNumber(lat) && n >= -90 && n <= 90;
}

export function isValidLongitude(lon) {
  const n = parseFloat(lon);
  return isNumber(lon) && n >= -180 && n <= 180;
}

export function validateCoordinates(lat, lon) {
  return isValidLatitude(lat) && isValidLongitude(lon);
}

/* -------------------------------------------------------
   STRING VALIDATION
------------------------------------------------------- */

export function minLength(value, min) {
  return String(value)?.length >= min;
}

export function maxLength(value, max) {
  return String(value)?.length <= max;
}

export function isAlpha(value) {
  return /^[A-Za-z ]+$/.test(String(value));
}

export function isAlphanumeric(value) {
  return /^[A-Za-z0-9 ]+$/.test(String(value));
}

/* -------------------------------------------------------
   FORM ERROR HELPERS
------------------------------------------------------- */

export function getCoordinateError(lat, lon) {
  if (!isRequired(lat) || !isRequired(lon)) return "Coordinates required.";
  if (!isValidLatitude(lat)) return "Invalid latitude.";
  if (!isValidLongitude(lon)) return "Invalid longitude.";
  return null;
}

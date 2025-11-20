import React, { useState } from "react";
import useNavigation from "../../hooks/useNavigation";
import { APP_SETTINGS } from "../../config";
import Button from "../Common/Button";

/**
 * RouteCalculator — OrbitIQ
 *
 * Provides:
 * - Origin & destination inputs
 * - Preferences (avoid highways)
 * - "Calculate Route" action
 */

export default function RouteCalculator() {
  const { calculateRoute, loadingRoute } = useNavigation();

  const [form, setForm] = useState({
    origin: {
      lat: APP_SETTINGS.DEFAULT_LOCATION.lat,
      lon: APP_SETTINGS.DEFAULT_LOCATION.lon
    },
    destination: {
      lat: "",
      lon: ""
    },
    avoidHighways: false
  });

  const updateField = (section, key, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const updatePreference = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const calculate = async () => {
    if (!form.destination.lat || !form.destination.lon) return;

    const origin = {
      lat: parseFloat(form.origin.lat),
      lon: parseFloat(form.origin.lon)
    };

    const dest = {
      lat: parseFloat(form.destination.lat),
      lon: parseFloat(form.destination.lon)
    };

    const prefs = {
      avoidHighways: form.avoidHighways
    };

    await calculateRoute(origin, dest, prefs);
  };

  return (
    <div className="space-y-4">
      {/* Origin */}
      <div>
        <h3 className="font-medium text-gray-700 mb-2">Origin</h3>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Latitude"
            value={form.origin.lat}
            onChange={(e) => updateField("origin", "lat", e.target.value)}
            className="orbit-input"
          />

          <input
            type="number"
            placeholder="Longitude"
            value={form.origin.lon}
            onChange={(e) => updateField("origin", "lon", e.target.value)}
            className="orbit-input"
          />
        </div>
      </div>

      {/* Destination */}
      <div>
        <h3 className="font-medium text-gray-700 mb-2">Destination</h3>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Latitude"
            value={form.destination.lat}
            onChange={(e) =>
              updateField("destination", "lat", e.target.value)
            }
            className="orbit-input"
          />

          <input
            type="number"
            placeholder="Longitude"
            value={form.destination.lon}
            onChange={(e) =>
              updateField("destination", "lon", e.target.value)
            }
            className="orbit-input"
          />
        </div>
      </div>

      {/* Preferences */}
      <div>
        <h3 className="font-medium text-gray-700 mb-2">Preferences</h3>

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={form.avoidHighways}
            onChange={(e) => updatePreference("avoidHighways", e.target.checked)}
          />
          <span className="text-sm text-gray-600">Avoid Highways</span>
        </label>
      </div>

      {/* Calculate */}
      <Button onClick={calculate} disabled={loadingRoute}>
        {loadingRoute ? "Calculating..." : "Calculate Route"}
      </Button>
    </div>
  );
}

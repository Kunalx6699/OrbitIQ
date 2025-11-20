import React, { useState } from "react";
import Card from "../components/Common/Card";
import { APP_SETTINGS } from "../config";

/**
 * SettingsPage — OrbitIQ
 *
 * Allows user to adjust:
 * - Default coordinates
 * - Units (metric/imperial)
 * - Refresh intervals
 * - Theme mode (future)
 */

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    lat: APP_SETTINGS.DEFAULT_LOCATION.lat,
    lon: APP_SETTINGS.DEFAULT_LOCATION.lon,
    city: APP_SETTINGS.DEFAULT_LOCATION.city,
    units: APP_SETTINGS.UNITS,
    weatherInterval: APP_SETTINGS.REFRESH_INTERVAL_WEATHER,
    satelliteInterval: APP_SETTINGS.REFRESH_INTERVAL_SATELLITES,
    navigationInterval: APP_SETTINGS.REFRESH_INTERVAL_NAVIGATION
  });

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6 orbit-fade-in">
      <h1 className="text-2xl font-semibold text-orbit-700">Settings</h1>
      <p className="text-gray-600">Customize your OrbitIQ experience.</p>

      {/* Location Settings */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Default Location
        </h2>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">
              City
            </label>
            <input
              type="text"
              value={settings.city}
              onChange={(e) => updateSetting("city", e.target.value)}
              className="orbit-input w-full mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Latitude
              </label>
              <input
                type="number"
                value={settings.lat}
                onChange={(e) => updateSetting("lat", parseFloat(e.target.value))}
                className="orbit-input w-full mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Longitude
              </label>
              <input
                type="number"
                value={settings.lon}
                onChange={(e) => updateSetting("lon", parseFloat(e.target.value))}
                className="orbit-input w-full mt-1"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Units */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-4">Units</h2>

        <div className="flex items-center space-x-4">
          <button
            className={`orbit-btn ${
              settings.units === "metric" ? "" : "bg-gray-300 text-gray-700"
            }`}
            onClick={() => updateSetting("units", "metric")}
          >
            Metric (°C, km)
          </button>

          <button
            className={`orbit-btn ${
              settings.units === "imperial" ? "" : "bg-gray-300 text-gray-700"
            }`}
            onClick={() => updateSetting("units", "imperial")}
          >
            Imperial (°F, miles)
          </button>
        </div>
      </Card>

      {/* Refresh Intervals */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Refresh Intervals
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Weather Refresh (ms)
            </label>
            <input
              type="number"
              value={settings.weatherInterval}
              onChange={(e) =>
                updateSetting("weatherInterval", parseInt(e.target.value))
              }
              className="orbit-input w-full mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Satellite Refresh (ms)
            </label>
            <input
              type="number"
              value={settings.satelliteInterval}
              onChange={(e) =>
                updateSetting("satelliteInterval", parseInt(e.target.value))
              }
              className="orbit-input w-full mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Navigation Refresh (ms)
            </label>
            <input
              type="number"
              value={settings.navigationInterval}
              onChange={(e) =>
                updateSetting("navigationInterval", parseInt(e.target.value))
              }
              className="orbit-input w-full mt-1"
            />
          </div>
        </div>
      </Card>

      {/* Theme (Future expansion) */}
      <Card>
        <h2 className="text-lg font-medium text-gray-700 mb-4">
          Theme (Coming Soon)
        </h2>
        <p className="text-gray-500 text-sm">
          Dark mode and UI presets will be available in a future update.
        </p>
      </Card>
    </div>
  );
}

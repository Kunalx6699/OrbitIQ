import React from "react";

/**
 * GPSStatus — OrbitIQ
 *
 * Props:
 *   gps = {
 *     accuracy: "Excellent" | "Good" | "Moderate" | "Weak" | "Low",
 *     bars: number (1–5)
 *   }
 */

export default function GPSStatus({ gps }) {
  if (!gps) return null;

  return (
    <div className="flex items-center space-x-4">
      {/* Signal Bars */}
      <div className="flex space-x-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`w-2 h-6 rounded-sm transition ${
              i < gps.bars ? "bg-orbit-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Accuracy Label */}
      <span className="text-gray-700 font-medium text-lg">
        {gps.accuracy}
      </span>
    </div>
  );
}

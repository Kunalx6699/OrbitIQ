import React, { useMemo } from "react";

/**
 * SafetyIndex — OrbitIQ
 *
 * Calculates a weather-only safety score.
 *
 * Score breakdown:
 *  - Clear/Cloudy: safe
 *  - Rain lowers score
 *  - Storm heavily reduces score
 *  - Low visibility reduces score
 *  - High wind reduces score
 */

export default function SafetyIndex({ weather }) {
  const { level, color, score } = useMemo(() => {
    if (!weather) {
      return {
        level: "Unknown",
        color: "text-gray-500",
        score: 0
      };
    }

    let score = 100;

    // Weather condition impact
    const condition = weather.condition?.toLowerCase();

    if (condition.includes("storm")) score -= 40;
    else if (condition.includes("rain")) score -= 20;

    // Visibility impact
    if (weather.visibility < 2) score -= 20;
    else if (weather.visibility < 5) score -= 10;

    // Wind impact
    if (weather.windSpeed > 40) score -= 20;
    else if (weather.windSpeed > 25) score -= 10;

    // Pressure extremes
    if (weather.pressure < 990 || weather.pressure > 1030) score -= 10;

    // Clamp range
    score = Math.max(0, Math.min(100, score));

    const level =
      score >= 80 ? "Good" : score >= 60 ? "Moderate" : "Poor";

    const color =
      score >= 80
        ? "text-green-600"
        : score >= 60
        ? "text-yellow-500"
        : "text-red-600";

    return { level, color, score };
  }, [weather]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-lg font-medium text-gray-700">{level}</span>
        <span className={`text-2xl font-bold ${color}`}>{score}</span>
      </div>

      <p className="text-gray-500 text-sm">
        Based solely on weather conditions (visibility, wind, storms).
      </p>
    </div>
  );
}

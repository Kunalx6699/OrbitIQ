import React from "react";

/**
 * Loading — OrbitIQ
 *
 * A minimal animated loader for async states.
 */

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="flex space-x-1">
        <span className="w-2 h-2 bg-orbit-600 rounded-full animate-bounce"></span>
        <span
          className="w-2 h-2 bg-orbit-600 rounded-full animate-bounce"
          style={{ animationDelay: "0.15s" }}
        ></span>
        <span
          className="w-2 h-2 bg-orbit-600 rounded-full animate-bounce"
          style={{ animationDelay: "0.3s" }}
        ></span>
      </div>
    </div>
  );
}

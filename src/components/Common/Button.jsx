import React from "react";

/**
 * Button — OrbitIQ
 *
 * Props:
 *  - children
 *  - onClick
 *  - disabled
 *  - className (optional overrides)
 */

export default function Button({ children, onClick, disabled, className = "" }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-lg font-medium transition
        bg-orbit-600 text-white hover:bg-orbit-700
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
}

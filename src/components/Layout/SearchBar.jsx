import React from "react";

/**
 * SearchBar — OrbitIQ
 *
 * Props:
 *  - value
 *  - onChange(event)
 *  - placeholder
 */

export default function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="w-full">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-xl border border-gray-300 shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-orbit-500 
                   bg-white/80 backdrop-blur text-gray-700"
      />
    </div>
  );
}

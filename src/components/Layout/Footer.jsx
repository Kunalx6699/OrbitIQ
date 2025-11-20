import React from "react";

/**
 * Footer — OrbitIQ
 *
 * Props:
 *  - activeTab
 *  - onQuickNavigate(tabId)
 */

export default function Footer({ activeTab, onQuickNavigate }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "navigation", label: "Navigation" },
    { id: "satellites", label: "Satellites" },
    { id: "weather", label: "Weather" },
    { id: "settings", label: "Settings" }
  ];

  return (
    <footer className="mt-10 py-6 bg-white/80 backdrop-blur border-t border-gray-200 hidden sm:block">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        
        <span className="text-gray-500 text-sm">
          OrbitIQ © {new Date().getFullYear()}
        </span>

        <div className="flex space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onQuickNavigate(item.id)}
              className={`text-sm font-medium transition ${
                activeTab === item.id
                  ? "text-orbit-700"
                  : "text-gray-600 hover:text-orbit-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

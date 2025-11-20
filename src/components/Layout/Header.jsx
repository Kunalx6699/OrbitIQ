import React from "react";

/**
 * Header — OrbitIQ
 *
 * Props:
 *  - title
 *  - subtitle
 *  - tabs: [{ id, label }]
 *  - activeTab
 *  - onTabChange(id)
 */

export default function Header({ title, subtitle, tabs, activeTab, onTabChange }) {
  return (
    <header className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-bold text-orbit-700">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-500 text-sm sm:text-base">{subtitle}</p>
        )}

        {/* Navigation Tabs */}
        <nav className="mt-4 hidden md:flex space-x-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`pb-2 border-b-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "border-orbit-600 text-orbit-700"
                  : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

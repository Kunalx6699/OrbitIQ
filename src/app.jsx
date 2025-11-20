import React, { useState } from "react";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import HomePage from "./pages/HomePage";
import NavigationTab from "./components/Navigation/NavigationTab";
import SatellitesTab from "./components/Satellites/SatellitesTab";
import WeatherTab from "./components/Weather/WeatherTab";
import SettingsPage from "./pages/SettingsPage";

/**
 * App.jsx — OrbitIQ main app shell
 *
 * Responsibilities:
 * - Provide top-level layout (Header / Footer)
 * - Control tab navigation (desktop + mobile)
 * - Provide a small, resilient shell so each tab can be developed independently
 *
 * Note:
 * - This file intentionally uses simple client-side tab state (no router)
 *   to keep the app lightweight and deterministic for the stepwise build.
 * - Each tab component is imported from its step; those files will be
 *   generated/rewritten in subsequent steps.
 */

const TABS = [
  { id: "home", label: "Home", comp: HomePage },
  { id: "navigation", label: "Navigation", comp: NavigationTab },
  { id: "satellites", label: "Satellites", comp: SatellitesTab },
  { id: "weather", label: "Weather", comp: WeatherTab },
  { id: "settings", label: "Settings", comp: SettingsPage },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const ActiveComponent = (TABS.find((t) => t.id === activeTab) || TABS[0])
    .comp;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-gray-900 antialiased">
      {/* Header */}
      <Header
        title="OrbitIQ"
        subtitle="Satellite-powered navigation & weather-aware routing"
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={TABS.map((t) => ({ id: t.id, label: t.label }))}
      />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <section
          aria-live="polite"
          aria-atomic="true"
          className="w-full bg-white/60 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <ActiveComponent />
        </section>
      </main>

      {/* Footer */}
      <Footer
        onQuickNavigate={(tabId) => {
          if (!tabId) return;
          setActiveTab(tabId);
          // Smooth scroll to top of main on quick nav
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        activeTab={activeTab}
      />

      {/* Mobile bottom nav (compact, accessible) */}
      <nav
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 bg-white/95 backdrop-blur rounded-full shadow-md border border-gray-100 px-3 py-2 flex space-x-2"
        role="navigation"
        aria-label="Primary"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-lg"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            aria-current={activeTab === tab.id ? "page" : undefined}
            aria-label={tab.label}
            title={tab.label}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

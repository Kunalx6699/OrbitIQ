# 🚀 OrbitIQ — Satellite-Powered Navigation System

OrbitIQ is a modern, React-based navigation system that combines:

- Live satellite tracking (N2YO)
- Weather-powered routing (OpenWeatherMap)
- Traffic-aware delays
- Real-time GPS accuracy simulation
- Clean Tailwind UI
- Modular, scalable architecture

OrbitIQ focuses on **accuracy, speed, and clarity**, offering true orbital intelligence for navigation and planning.

---

## 🌌 Features

### 🛰 Satellite Intelligence
- Real-time satellites above your location  
- Per-satellite position tracking  
- Visual pass & radio pass predictions  
- Satellite categories & metadata  
- Live orbital movement every 5 seconds  

### 🌤 Weather Awareness
- Live weather (temperature, wind, visibility, pressure)  
- 5-day forecast  
- Weather-only safety index  
- Navigation safety scoring (weather + satellites + traffic)  

### 🧭 Smart Navigation
- Mock routing engine (upgrade-ready to Mapbox/OSRM)  
- Distance, duration, fuel, tolls  
- Traffic delay simulation  
- Waypoints  
- Safety scoring for routes  

### 📡 GPS Status Simulation
- Signal strength (1–5 bars)  
- Accuracy levels based on satellite count  

### 🎨 OrbitIQ UI
- Clean Tailwind design  
- Responsive layout  
- Accessible components  
- Smooth animations  

---

## 🛠 Tech Stack

- **React.js**
- **Tailwind CSS**
- **Axios**
- **OpenWeatherMap API**
- **N2YO Satellite API**
- **Custom Hooks**
- **Modular Services**
- **Fully Componentized UI**

---

## 📁 Folder Structure

OrbitIQ/
│
├── public/
│ ├── index.html
│ ├── manifest.json
│ └── icons...
│
├── src/
│ ├── app.jsx
│ ├── index.js
│ ├── config.js
│
│ ├── services/
│ │ ├── weatherService.js
│ │ ├── satelliteService.js
│ │ ├── navigationService.js
│ │ └── trafficService.js
│
│ ├── hooks/
│ │ ├── useWeather.js
│ │ ├── useSatellites.js
│ │ └── useNavigation.js
│
│ ├── components/
│ │ ├── Navigation/
│ │ ├── Satellites/
│ │ ├── Weather/
│ │ ├── Common/
│ │ └── Layout/
│
│ ├── pages/
│ │ ├── HomePage.jsx
│ │ ├── SettingsPage.jsx
│ │ ├── NavigationTab.jsx
│ │ ├── SatellitesTab.jsx
│ │ └── WeatherTab.jsx
│
│ ├── utils/
│ │ ├── helpers.js
│ │ ├── constants.js
│ │ └── validators.js
│
│ ├── styles/
│ │ └── index.css
│
├── tailwind.config.js
└── package.json


---

## 🔑 Environment Variables

Create a `.env` file:


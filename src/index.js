import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import "./styles/index.css";

/**
 * index.js — Entry point for OrbitIQ
 *
 * Responsibilities:
 * - Initialize React root
 * - Render App.jsx with global styles
 * - Provide a clean bootstrap with no deprecated APIs
 */

const rootElement = document.getElementById("root");

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

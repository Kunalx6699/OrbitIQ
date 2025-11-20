import axios from "axios";
import { API_CONFIG, SATELLITE_TYPES } from "../config";

/**
 * SatelliteService — OrbitIQ
 *
 * Responsibilities:
 * - Fetch satellite positions
 * - Fetch satellites currently above a location
 * - Fetch visual and radio passes
 * - Provide normalized satellite objects
 */

class SatelliteService {
  constructor() {
    this.apiKey = API_CONFIG.SATELLITE_API_KEY;
    this.baseUrl = API_CONFIG.SATELLITE_BASE_URL;
  }

  /* ---------------------------------------------
     POSITIONS (Real-time orbital data)
     N2YO:
     /positions/{id}/{lat}/{lon}/{alt}/{seconds}&apiKey=KEY
  --------------------------------------------- */
  async getSatellitePositions(noradId, lat, lon, alt = 0, seconds = 10) {
    try {
      const url = `${this.baseUrl}/positions/${noradId}/${lat}/${lon}/${alt}/${seconds}&apiKey=${this.apiKey}`;

      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error("Satellite positions error:", error);
      return this._mockPositions(noradId);
    }
  }

  /* ---------------------------------------------
     SATELLITES ABOVE LOCATION
     /above/{lat}/{lon}/{alt}/{radius}/{category}&apiKey=KEY
  --------------------------------------------- */
  async getSatellitesAbove(lat, lon, alt = 0, radius = 90, category = 0) {
    try {
      const url = `${this.baseUrl}/above/${lat}/${lon}/${alt}/${radius}/${category}&apiKey=${this.apiKey}`;
      const response = await axios.get(url);

      if (!response.data.above) return [];
      return response.data.above.map((sat) => this._normalizeSatellite(sat));
    } catch (error) {
      console.error("Satellites above error:", error);
      return this._mockSatellites();
    }
  }

  /* ---------------------------------------------
     VISUAL PASSES
     /visualpasses/{id}/{lat}/{lon}/{alt}/{days}/{minVisibility}&apiKey=KEY
  --------------------------------------------- */
  async getVisualPasses(noradId, lat, lon, alt = 0, days = 1, minVisibility = 0) {
    try {
      const url = `${this.baseUrl}/visualpasses/${noradId}/${lat}/${lon}/${alt}/${days}/${minVisibility}&apiKey=${this.apiKey}`;
      const response = await axios.get(url);

      return response.data.passes || [];
    } catch (error) {
      console.error("Visual passes error:", error);
      return [];
    }
  }

  /* ---------------------------------------------
     RADIO PASSES
  --------------------------------------------- */
  async getRadioPasses(noradId, lat, lon, alt = 0, days = 1, minElevation = 10) {
    try {
      const url = `${this.baseUrl}/radiopasses/${noradId}/${lat}/${lon}/${alt}/${days}/${minElevation}&apiKey=${this.apiKey}`;
      const response = await axios.get(url);

      return response.data.passes || [];
    } catch (error) {
      console.error("Radio passes error:", error);
      return [];
    }
  }

  /* ---------------------------------------------
     NORMALIZATION
  --------------------------------------------- */
  _normalizeSatellite(sat) {
    return {
      id: sat.satid,
      name: sat.satname,
      type: SATELLITE_TYPES.NAVIGATION, // Many satellites aren't categorized in API
      launchDate: sat.launch_date || null,
      alt: sat.satalt,
      lat: sat.satlat,
      lon: sat.satlng,
      footprint: sat.footprint,
      version: sat.version || "",
      raw: sat
    };
  }

  /* ---------------------------------------------
     MOCK FALLBACK DATA
  --------------------------------------------- */
  _mockPositions(id) {
    return {
      info: { satid: id, satname: "Mock Satellite" },
      positions: [
        {
          satlatitude: 28.6,
          satlongitude: 77.2,
          sataltitude: 420,
          timestamp: Date.now() / 1000
        }
      ]
    };
  }

  _mockSatellites() {
    return [
      {
        id: 1,
        name: "GPS IIF-12",
        type: SATELLITE_TYPES.NAVIGATION,
        alt: 20200,
        lat: 50.0,
        lon: -100.0,
        footprint: 3000
      }
    ];
  }
}

export default new SatelliteService();

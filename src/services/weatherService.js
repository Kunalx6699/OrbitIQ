import axios from "axios";
import { API_CONFIG, WEATHER_CONDITIONS } from "../config";

/**
 * WeatherService — OrbitIQ
 *
 * Responsibilities:
 * - Fetch current weather by city or coordinates
 * - Fetch short forecast (3–5 days)
 * - Normalize weather data into OrbitIQ format
 * - Gracefully handle API errors
 */

class WeatherService {
  constructor() {
    this.apiKey = API_CONFIG.WEATHER_API_KEY;
    this.baseUrl = API_CONFIG.WEATHER_BASE_URL;
  }

  /* ---------------------------------------------
     CURRENT WEATHER BY CITY
  --------------------------------------------- */
  async getCurrentWeather(city) {
    try {
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: "metric"
        }
      });

      return this._normalizeWeather(response.data);
    } catch (error) {
      console.error("Weather error:", error);
      return null;
    }
  }

  /* ---------------------------------------------
     CURRENT WEATHER BY COORDINATES
  --------------------------------------------- */
  async getWeatherByCoords(lat, lon) {
    try {
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          lat,
          lon,
          appid: this.apiKey,
          units: "metric"
        }
      });

      return this._normalizeWeather(response.data);
    } catch (error) {
      console.error("Weather error:", error);
      return null;
    }
  }

  /* ---------------------------------------------
     FORECAST (Next 5 Days, 3hr intervals)
  --------------------------------------------- */
  async getForecast(city, count = 40) {
    try {
      const response = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: "metric",
          cnt: count
        }
      });

      return response.data.list || [];
    } catch (error) {
      console.error("Forecast error:", error);
      return [];
    }
  }

  /* ---------------------------------------------
     INTERNAL NORMALIZATION
  --------------------------------------------- */
  _normalizeWeather(data) {
    return {
      city: data.name,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0]?.main || "Unknown",
      description: data.weather[0]?.description || "",
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      visibility: (data.visibility || 0) / 1000, // convert to km
      windSpeed: (data.wind.speed * 3.6).toFixed(1), // m/s → km/h
      windDeg: data.wind.deg || 0,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      icon: data.weather[0]?.icon || "",
      raw: data
    };
  }
}

export default new WeatherService();

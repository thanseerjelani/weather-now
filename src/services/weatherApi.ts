import { WeatherApiResponse, WeatherData, LocationCoords } from '../types/weather.types';
import { API_BASE_URL, ERROR_MESSAGES, REQUEST_TIMEOUT } from '../utils/constants';

/**
 * Weather API service for fetching current weather data
 */
class WeatherApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  /**
   * Fetch current weather data for given coordinates
   */
  async getCurrentWeather(
    coords: LocationCoords,
    locationName: string,
    country: string
  ): Promise<WeatherData> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

      const url = `${this.baseURL}/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true&timezone=auto`;
      
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
        }
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: WeatherApiResponse = await response.json();

      if (!data.current_weather) {
        throw new Error('Invalid weather data received');
      }

      // Transform API response to our application format
      const weatherData: WeatherData = {
        location: {
          name: locationName,
          country: country,
          latitude: data.latitude,
          longitude: data.longitude
        },
        current: {
          temperature: data.current_weather.temperature,
          weatherCode: data.current_weather.weathercode,
          windSpeed: data.current_weather.windspeed,
          windDirection: data.current_weather.winddirection,
          isDay: data.current_weather.is_day === 1,
          time: data.current_weather.time
        }
      };

      return weatherData;

    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout. Please try again.');
        }
        
        // Handle network errors
        if (!navigator.onLine) {
          throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
        }
      }
      
      console.error('Weather API error:', error);
      throw new Error(ERROR_MESSAGES.GENERIC_ERROR);
    }
  }

  /**
   * Fetch weather data with additional current conditions (future enhancement)
   */
  async getDetailedWeather(
    coords: LocationCoords,
    locationName: string,
    country: string
  ): Promise<WeatherData & { additional: any }> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

      const url = `${this.baseURL}/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true&current=temperature_2m,relativehumidity_2m,apparent_temperature,is_day,precipitation,weathercode,cloudcover,pressure_msl,surface_pressure,windspeed_10m,winddirection_10m,windgusts_10m&timezone=auto`;
      
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
        }
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.current_weather) {
        throw new Error('Invalid weather data received');
      }

      // Basic weather data
      const baseWeatherData: WeatherData = {
        location: {
          name: locationName,
          country: country,
          latitude: data.latitude,
          longitude: data.longitude
        },
        current: {
          temperature: data.current_weather.temperature,
          weatherCode: data.current_weather.weathercode,
          windSpeed: data.current_weather.windspeed,
          windDirection: data.current_weather.winddirection,
          isDay: data.current_weather.is_day === 1,
          time: data.current_weather.time
        }
      };

      // Additional detailed data if available
      const additional = data.current ? {
        humidity: data.current.relativehumidity_2m?.[0],
        apparentTemperature: data.current.apparent_temperature?.[0],
        precipitation: data.current.precipitation?.[0],
        cloudCover: data.current.cloudcover?.[0],
        pressure: data.current.pressure_msl?.[0],
        windGusts: data.current.windgusts_10m?.[0]
      } : {};

      return {
        ...baseWeatherData,
        additional
      };

    } catch (error) {
      // Fallback to basic weather data if detailed request fails
      console.warn('Detailed weather request failed, falling back to basic data');
      return this.getCurrentWeather(coords, locationName, country) as Promise<WeatherData & { additional: any }>;
    }
  }
}

// Export singleton instance
export const weatherApi = new WeatherApiService();
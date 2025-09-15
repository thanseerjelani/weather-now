import { GeocodingApiResponse, LocationCoords } from '../types/weather.types';
import { GEOCODING_BASE_URL, ERROR_MESSAGES, REQUEST_TIMEOUT } from '../utils/constants';

/**
 * Geocoding API service for converting city names to coordinates
 */
class GeocodingApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = GEOCODING_BASE_URL;
  }

  /**
   * Search for a city and return its coordinates
   */
  async searchCity(cityName: string): Promise<LocationCoords & { name: string; country: string }> {
    if (!cityName.trim()) {
      throw new Error(ERROR_MESSAGES.INVALID_INPUT);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

      const url = `${this.baseURL}/search?name=${encodeURIComponent(cityName.trim())}&count=1&language=en&format=json`;
      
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

      const data: GeocodingApiResponse = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error(ERROR_MESSAGES.CITY_NOT_FOUND);
      }

      const result = data.results[0];
      
      return {
        latitude: result.latitude,
        longitude: result.longitude,
        name: result.name,
        country: result.country
      };

    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout. Please try again.');
        }
        
        // Re-throw known error messages
        if (Object.values(ERROR_MESSAGES).includes(error.message)) {
          throw error;
        }
        
        // Handle network errors
        if (!navigator.onLine) {
          throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
        }
      }
      
      console.error('Geocoding API error:', error);
      throw new Error(ERROR_MESSAGES.GENERIC_ERROR);
    }
  }

  /**
   * Get multiple city suggestions for autocomplete (future enhancement)
   */
  async getCitySuggestions(query: string, limit: number = 5): Promise<Array<{ name: string; country: string }>> {
    if (!query.trim() || query.length < 2) {
      return [];
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

      const url = `${this.baseURL}/search?name=${encodeURIComponent(query.trim())}&count=${limit}&language=en&format=json`;
      
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
        }
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        return [];
      }

      const data: GeocodingApiResponse = await response.json();

      if (!data.results) {
        return [];
      }

      return data.results.map(result => ({
        name: result.name,
        country: result.country
      }));

    } catch (error) {
      console.error('City suggestions error:', error);
      return [];
    }
  }
}

// Export singleton instance
export const geocodingApi = new GeocodingApiService();
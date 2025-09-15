import { useState, useCallback } from 'react';
import { WeatherData, WeatherState, LocationCoords } from '../types/weather.types';
import { weatherApi } from '../services/weatherApi';
import { geocodingApi } from '../services/geocodingApi';
import { isValidCityName } from '../utils/formatters';
import { ERROR_MESSAGES } from '../utils/constants';

interface UseWeatherDataReturn extends WeatherState {
  searchWeatherByCity: (cityName: string) => Promise<void>;
  searchWeatherByCoordinates: (coords: LocationCoords, locationName?: string, country?: string) => Promise<void>;
  clearError: () => void;
  clearData: () => void;
}

/**
 * Custom hook for managing weather data state and API calls
 */
export const useWeatherData = (): UseWeatherDataReturn => {
  const [state, setState] = useState<WeatherState>({
    data: null,
    loading: false,
    error: null
  });

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  const clearData = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null
    });
  }, []);

  /**
   * Search weather data by city name
   */
  const searchWeatherByCity = useCallback(async (cityName: string): Promise<void> => {
    if (!isValidCityName(cityName)) {
      setState(prev => ({
        ...prev,
        error: ERROR_MESSAGES.INVALID_INPUT,
        loading: false
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Step 1: Get coordinates for the city
      const locationData = await geocodingApi.searchCity(cityName);
      
      // Step 2: Get weather data for those coordinates
      const weatherData = await weatherApi.getCurrentWeather(
        {
          latitude: locationData.latitude,
          longitude: locationData.longitude
        },
        locationData.name,
        locationData.country
      );

      setState({
        data: weatherData,
        loading: false,
        error: null
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }));
    }
  }, []);

  /**
   * Search weather data by coordinates (for geolocation)
   */
  const searchWeatherByCoordinates = useCallback(async (
    coords: LocationCoords,
    locationName: string = 'Current Location',
    country: string = ''
  ): Promise<void> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const weatherData = await weatherApi.getCurrentWeather(
        coords,
        locationName,
        country
      );

      setState({
        data: weatherData,
        loading: false,
        error: null
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.GENERIC_ERROR;
      
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }));
    }
  }, []);

  return {
    ...state,
    searchWeatherByCity,
    searchWeatherByCoordinates,
    clearError,
    clearData
  };
};
import { useState, useCallback } from 'react';
import { LocationCoords } from '../types/weather.types';
import { ERROR_MESSAGES } from '../utils/constants';

interface GeolocationState {
  coordinates: LocationCoords | null;
  loading: boolean;
  error: string | null;
  isSupported: boolean;
}

interface UseGeolocationReturn extends GeolocationState {
  getCurrentLocation: () => void;
  clearError: () => void;
}

/**
 * Custom hook for handling geolocation functionality
 */
export const useGeolocation = (): UseGeolocationReturn => {
  const [state, setState] = useState<GeolocationState>({
    coordinates: null,
    loading: false,
    error: null,
    isSupported: 'geolocation' in navigator
  });

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  const getCurrentLocation = useCallback(() => {
    // Clear any existing errors first
    setState(prev => ({ ...prev, error: null, loading: true }));

    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: 'Geolocation is not supported by this browser.',
        isSupported: false,
        loading: false
      }));
      return;
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000, // 10 seconds timeout
      maximumAge: 300000 // 5 minutes cache
    };

    const onSuccess = (position: GeolocationPosition) => {
      const coordinates: LocationCoords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      };

      setState(prev => ({
        ...prev,
        coordinates,
        loading: false,
        error: null
      }));
    };

    const onError = (error: GeolocationPositionError) => {
      let errorMessage: string;

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = ERROR_MESSAGES.LOCATION_DENIED;
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = ERROR_MESSAGES.LOCATION_UNAVAILABLE;
          break;
        case error.TIMEOUT:
          errorMessage = 'Location request timed out. Please try again.';
          break;
        default:
          errorMessage = ERROR_MESSAGES.LOCATION_UNAVAILABLE;
          break;
      }

      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
        coordinates: null
      }));
    };

    // Request current position
    navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
  }, []);

  return {
    ...state,
    getCurrentLocation,
    clearError
  };
};
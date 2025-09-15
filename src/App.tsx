import React, { useState, useEffect } from 'react';
import { Cloud, Github, RefreshCw } from 'lucide-react';
import SearchForm from './components/SearchForm';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useWeatherData } from './hooks/useWeatherData';
import { useGeolocation } from './hooks/useGeolocation';
import { DEFAULT_CITY } from './utils/constants';
import './App.css';

/**
 * Main Weather App Component
 */
const App: React.FC = () => {
  // State management
  const [temperatureUnit, setTemperatureUnit] = useState<'celsius' | 'fahrenheit'>('celsius');
  const [lastSearchedCity, setLastSearchedCity] = useState<string>('');

  // Custom hooks
  const weatherData = useWeatherData();
  const geolocation = useGeolocation();

  // Load default weather on app start
  useEffect(() => {
    if (!weatherData.data && !weatherData.loading) {
      weatherData.searchWeatherByCity(DEFAULT_CITY);
      setLastSearchedCity(DEFAULT_CITY);
    }
  }, []);

  // Handle geolocation success
  useEffect(() => {
    if (geolocation.coordinates && !geolocation.loading && !geolocation.error) {
      weatherData.searchWeatherByCoordinates(
        geolocation.coordinates,
        'Current Location',
        ''
      );
    }
  }, [geolocation.coordinates, geolocation.loading, geolocation.error]);

  // Event handlers
  const handleCitySearch = async (city: string) => {
    weatherData.clearError();
    await weatherData.searchWeatherByCity(city);
    setLastSearchedCity(city);
  };

  const handleGetCurrentLocation = () => {
    geolocation.clearError();
    weatherData.clearError();
    geolocation.getCurrentLocation();
  };

  const handleToggleTemperatureUnit = () => {
    setTemperatureUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const handleRetry = () => {
    if (lastSearchedCity) {
      weatherData.clearError();
      weatherData.searchWeatherByCity(lastSearchedCity);
    } else {
      weatherData.clearError();
      weatherData.searchWeatherByCity(DEFAULT_CITY);
    }
  };

  const handleClearError = () => {
    weatherData.clearError();
    geolocation.clearError();
  };

  // Determine current error state
  const currentError = weatherData.error || geolocation.error;
  const isLoading = weatherData.loading || geolocation.loading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary-500 rounded-lg">
                <Cloud className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Weather Now</h1>
                <p className="text-sm text-gray-600">Real-time weather conditions</p>
              </div>
            </div>

            {/* Optional: GitHub link or refresh button */}
            <div className="flex items-center space-x-2">
              {weatherData.data && (
                <button
                  onClick={handleRetry}
                  disabled={isLoading}
                  className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
                  title="Refresh weather data"
                >
                  <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Search Section */}
          <section className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Check Weather Conditions
            </h2>
            <p className="text-gray-600 mb-8">
              Enter a city name or use your current location to get real-time weather data
            </p>

            <SearchForm
              onSearch={handleCitySearch}
              loading={weatherData.loading}
              onGetCurrentLocation={handleGetCurrentLocation}
              locationLoading={geolocation.loading}
            />
          </section>

          {/* Weather Display Section */}
          <section className="flex justify-center">
            {isLoading && (
              <LoadingSpinner
                message={
                  geolocation.loading
                    ? 'Getting your location...'
                    : 'Fetching weather data...'
                }
              />
            )}

            {currentError && !isLoading && (
              <div className="w-full max-w-md mx-auto">
                <ErrorMessage
                  message={currentError}
                  onRetry={lastSearchedCity ? handleRetry : undefined}
                />
                <div className="mt-4 text-center">
                  <button
                    onClick={handleClearError}
                    className="text-sm text-gray-500 hover:text-gray-700 underline"
                  >
                    Dismiss error
                  </button>
                </div>
              </div>
            )}

            {weatherData.data && !isLoading && !currentError && (
              <WeatherCard
                weatherData={weatherData.data}
                temperatureUnit={temperatureUnit}
                onToggleUnit={handleToggleTemperatureUnit}
              />
            )}

            {!weatherData.data && !isLoading && !currentError && (
              <div className="text-center py-12">
                <Cloud className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Enter a city name to get started
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p>Weather data provided by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Open-Meteo API</a></p>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>Built with React & TypeScript</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                title="View source code"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
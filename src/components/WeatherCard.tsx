import React from 'react';
import { MapPin, Wind, Thermometer, Clock } from 'lucide-react';
import { WeatherCardProps } from '../types/weather.types';
import { WEATHER_CODES } from '../utils/constants';
import {
    formatTemperature,
    formatWindSpeed,
    formatWindDirection,
    formatTime,
    formatLocationName
} from '../utils/formatters';

/**
 * Weather card component displaying current weather information
 */
const WeatherCard: React.FC<WeatherCardProps> = ({
    weatherData,
    temperatureUnit,
    onToggleUnit
}) => {
    const { location, current } = weatherData;

    // Get weather condition details
    const weatherCondition = WEATHER_CODES[current.weatherCode] || {
        description: 'Unknown',
        icon: '❓'
    };

    // Format display values
    const temperature = formatTemperature(current.temperature, temperatureUnit);
    const windSpeed = formatWindSpeed(current.windSpeed);
    const windDirection = formatWindDirection(current.windDirection);
    const updateTime = formatTime(current.time);
    const locationDisplay = formatLocationName(location.name, location.country);

    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Header with location */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4 text-white">
                <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 opacity-90" />
                    <h2 className="text-lg font-semibold truncate">
                        {locationDisplay}
                    </h2>
                </div>
                <div className="flex items-center space-x-1 mt-1 opacity-90">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Updated: {updateTime}</span>
                </div>
            </div>

            {/* Main weather display */}
            <div className="px-6 py-8">
                {/* Temperature and condition */}
                <div className="text-center mb-8">
                    <div className="text-6xl mb-2 animate-bounce-slow">
                        {weatherCondition.icon}
                    </div>
                    <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-4xl font-bold text-gray-900">
                            {temperature.replace(/[°CF]/g, '')}
                        </span>
                        <div className="flex flex-col">
                            <button
                                onClick={onToggleUnit}
                                className="text-2xl text-gray-600 hover:text-primary-600 transition-colors duration-200 focus:outline-none"
                                title={`Switch to ${temperatureUnit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
                            >
                                °{temperatureUnit === 'celsius' ? 'C' : 'F'}
                            </button>
                        </div>
                    </div>
                    <p className="text-lg text-gray-600 font-medium">
                        {weatherCondition.description}
                    </p>
                </div>

                {/* Weather details */}
                <div className="grid grid-cols-2 gap-4">
                    {/* Wind Speed */}
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                            <Wind className="h-5 w-5 text-primary-500" />
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Wind Speed</p>
                        <p className="text-lg font-semibold text-gray-900">{windSpeed}</p>
                    </div>

                    {/* Wind Direction */}
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                            <div
                                className="w-5 h-5 border-2 border-primary-500 rounded-full flex items-center justify-center transform transition-transform duration-500"
                                style={{
                                    transform: `rotate(${current.windDirection}deg)`
                                }}
                            >
                                <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Wind Direction</p>
                        <p className="text-lg font-semibold text-gray-900">{windDirection}</p>
                    </div>

                    {/* Day/Night indicator */}
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                            <span className="text-2xl">
                                {current.isDay ? '☀️' : '🌙'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Time of Day</p>
                        <p className="text-lg font-semibold text-gray-900">
                            {current.isDay ? 'Day' : 'Night'}
                        </p>
                    </div>

                    {/* Temperature unit toggle */}
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                            <Thermometer className="h-5 w-5 text-primary-500" />
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Temperature Unit</p>
                        <button
                            onClick={onToggleUnit}
                            className="text-lg font-semibold text-primary-600 hover:text-primary-700 transition-colors duration-200 focus:outline-none focus:underline"
                        >
                            {temperatureUnit === 'celsius' ? 'Celsius' : 'Fahrenheit'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer with coordinates (for debugging/info) */}
            <div className="bg-gray-100 px-6 py-3 text-center">
                <p className="text-xs text-gray-500">
                    Coordinates: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </p>
            </div>
        </div>
    );
};

export default WeatherCard;
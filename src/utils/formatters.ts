/**
 * Utility functions for formatting weather data
 */

/**
 * Convert Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round((celsius * 9) / 5 + 32);
};

/**
 * Format temperature with unit
 */
export const formatTemperature = (
  temperature: number,
  unit: 'celsius' | 'fahrenheit' = 'celsius'
): string => {
  const temp = unit === 'fahrenheit' ? celsiusToFahrenheit(temperature) : Math.round(temperature);
  const symbol = unit === 'fahrenheit' ? '°F' : '°C';
  return `${temp}${symbol}`;
};

/**
 * Format wind speed
 */
export const formatWindSpeed = (speed: number): string => {
  return `${Math.round(speed)} km/h`;
};

/**
 * Format wind direction from degrees to cardinal direction
 */
export const formatWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

/**
 * Format timestamp to readable time
 */
export const formatTime = (timestamp: string): string => {
  try {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    return 'N/A';
  }
};

/**
 * Format location name
 */
export const formatLocationName = (name: string, country?: string): string => {
  if (country && country !== name) {
    return `${name}, ${country}`;
  }
  return name;
};

/**
 * Capitalize first letter of each word
 */
export const capitalizeWords = (text: string): string => {
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Validate if a string is a valid city name
 */
export const isValidCityName = (city: string): boolean => {
  const trimmed = city.trim();
  return trimmed.length >= 2 && /^[a-zA-Z\s\-'\.]+$/.test(trimmed);
};
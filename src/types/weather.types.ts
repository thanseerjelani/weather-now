// Weather API Response Types
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather: CurrentWeather;
  current_units: {
    time: string;
    interval: string;
    temperature: string;
    windspeed: string;
    winddirection: string;
    is_day: string;
    weathercode: string;
  };
}

// Geocoding API Response Types
export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id?: number;
  admin2_id?: number;
  admin3_id?: number;
  admin4_id?: number;
  timezone: string;
  population?: number;
  postcodes?: string[];
  country_id: number;
  country: string;
  admin1?: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
}

export interface GeocodingApiResponse {
  results?: GeocodingResult[];
  generationtime_ms: number;
}

// Application State Types
export interface WeatherData {
  location: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  current: {
    temperature: number;
    weatherCode: number;
    windSpeed: number;
    windDirection: number;
    isDay: boolean;
    time: string;
  };
}

export interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}

// Component Props Types
export interface SearchFormProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export interface WeatherCardProps {
  weatherData: WeatherData;
  temperatureUnit: 'celsius' | 'fahrenheit';
  onToggleUnit: () => void;
}

export interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export interface LoadingSpinnerProps {
  message?: string;
}

// Utility Types
export interface WeatherCondition {
  code: number;
  description: string;
  icon: string;
  isDay: boolean;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}
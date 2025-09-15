import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { SearchFormProps } from '../types/weather.types';

/**
 * Search form component with city input and current location button
 */
const SearchForm: React.FC<SearchFormProps & {
    onGetCurrentLocation: () => void;
    locationLoading: boolean;
    hasError?: boolean;
    onClearErrors?: () => void;
}> = ({
    onSearch,
    loading,
    onGetCurrentLocation,
    locationLoading,
    hasError = false,
    onClearErrors
}) => {
        const [city, setCity] = useState('');
        const [inputFocused, setInputFocused] = useState(false);

        // Handle form submission
        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (city.trim() && !loading && !locationLoading) {
                onSearch(city.trim());
            }
        };

        // Handle input change and clear errors
        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setCity(e.target.value);
            // Clear errors when user starts typing
            if (hasError && onClearErrors) {
                onClearErrors();
            }
        };

        // Handle Enter key press
        const handleKeyPress = (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' && !loading && !locationLoading) {
                handleSubmit(e as any);
            }
        };

        // Handle current location button click
        const handleLocationClick = () => {
            if (!locationLoading && !loading) {
                // Clear errors before requesting location
                if (hasError && onClearErrors) {
                    onClearErrors();
                }
                onGetCurrentLocation();
            }
        };

        // Clear input when loading starts (optional UX enhancement)
        useEffect(() => {
            if (loading) {
                // Optionally keep the city name visible while loading
                // setCity('');
            }
        }, [loading]);

        return (
            <div className="w-full max-w-md mx-auto space-y-4">
                {/* Search Input */}
                <form onSubmit={handleSubmit} className="relative">
                    <div className={`relative transition-all duration-200 ${inputFocused ? 'transform scale-105' : ''
                        }`}>
                        <input
                            type="text"
                            value={city}
                            onChange={handleInputChange}
                            onFocus={() => setInputFocused(true)}
                            onBlur={() => setInputFocused(false)}
                            onKeyPress={handleKeyPress}
                            placeholder="Enter city name..."
                            disabled={loading || locationLoading}
                            className={`w-full pl-10 pr-12 py-3 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${loading || locationLoading
                                    ? 'bg-gray-100 cursor-not-allowed opacity-75'
                                    : 'bg-white hover:border-primary-300'
                                } ${inputFocused && !loading && !locationLoading
                                    ? 'border-primary-500 shadow-lg ring-2 ring-primary-200'
                                    : 'border-gray-300'
                                }`}
                        />

                        {/* Search Icon */}
                        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 transition-colors duration-200 ${inputFocused && !loading && !locationLoading ? 'text-primary-500' : 'text-gray-400'
                            }`} />

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={!city.trim() || loading || locationLoading}
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-md transition-all duration-200 ${city.trim() && !loading && !locationLoading
                                    ? 'text-primary-600 hover:bg-primary-100 hover:text-primary-700'
                                    : 'text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Search className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </form>

                {/* Divider */}
                <div className="flex items-center space-x-4">
                    <hr className="flex-1 border-gray-200" />
                    <span className="text-xs text-gray-500 font-medium px-2">OR</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                {/* Current Location Button */}
                <button
                    onClick={handleLocationClick}
                    disabled={locationLoading || loading}
                    className={`w-full flex items-center justify-center space-x-2 py-3 px-4 border border-gray-300 rounded-lg font-medium transition-all duration-200 ${locationLoading || loading
                            ? 'bg-gray-100 cursor-not-allowed opacity-75'
                            : 'bg-white hover:bg-gray-50 hover:border-primary-300 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
                        }`}
                >
                    {locationLoading ? (
                        <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span className="text-gray-600">Getting location...</span>
                        </>
                    ) : (
                        <>
                            <MapPin className="h-5 w-5" />
                            <span>Use Current Location</span>
                        </>
                    )}
                </button>
            </div>
        );
    };

export default SearchForm;
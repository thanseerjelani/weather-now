import React from 'react';
import { Loader2 } from 'lucide-react';
import { LoadingSpinnerProps } from '../types/weather.types';

/**
 * Loading spinner component with optional message
 */
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
    message = 'Loading weather data...'
}) => {
    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-4">
            <div className="relative">
                <Loader2 className="h-8 w-8 text-primary-500 animate-spin" />
                <div className="absolute inset-0 h-8 w-8 rounded-full border-2 border-primary-100 animate-pulse" />
            </div>

            <p className="text-sm text-gray-600 font-medium animate-pulse">
                {message}
            </p>

            {/* Optional: Add dots animation */}
            <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
        </div>
    );
};

export default LoadingSpinner;
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { ErrorMessageProps } from '../types/weather.types';

/**
 * Error message component with optional retry functionality
 */
const ErrorMessage: React.FC<ErrorMessageProps & { onDismiss?: () => void }> = ({
    message,
    onRetry,
    onDismiss
}) => {
    return (
        <div className="relative flex flex-col items-center justify-center p-6 space-y-4 bg-red-50 border border-red-200 rounded-lg shadow-sm">
            {/* Dismiss button */}
            {onDismiss && (
                <button
                    onClick={onDismiss}
                    className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-600 transition-colors duration-200"
                    title="Dismiss error"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            )}

            <div className="flex items-center space-x-2 text-red-600">
                <AlertCircle className="h-6 w-6" />
                <span className="text-lg font-semibold">Oops!</span>
            </div>

            <p className="text-red-700 text-center max-w-md leading-relaxed">
                {message}
            </p>

            <div className="flex space-x-3">
                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                        <RefreshCw className="h-4 w-4" />
                        <span>Try Again</span>
                    </button>
                )}

                {onDismiss && (
                    <button
                        onClick={onDismiss}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                    >
                        <span>Dismiss</span>
                    </button>
                )}
            </div>

            {/* Subtle animation */}
            <div className="absolute -top-1 -left-1 w-full h-full border border-red-300 rounded-lg opacity-30 animate-ping pointer-events-none"></div>
        </div>
    );
};

export default ErrorMessage;
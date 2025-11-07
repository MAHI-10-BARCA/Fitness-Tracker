import React from 'react';

const LoadingSpinner = ({ size = 'lg', text = 'Loading...' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className={`${sizes[size]} relative`}>
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
        
        {/* Spinning ring */}
        <div className={`
          absolute inset-0 border-4 border-transparent rounded-full
          border-t-blue-500 border-r-purple-500
          animate-spin
        `}></div>
        
        {/* Inner dot */}
        <div className="absolute inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
      </div>
      
      {text && (
        <p className="text-gray-600 font-medium text-lg animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false,
  className = '',
  ...props 
}) => {
  const baseClasses = `
    inline-flex items-center justify-center font-semibold rounded-xl
    transition-all duration-200 transform hover:scale-105 active:scale-95
    focus:outline-none focus:ring-4 focus:ring-opacity-50
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    space-x-2
  `;

  const variants = {
    primary: `
      bg-gradient-to-r from-blue-500 to-purple-600 
      hover:from-blue-600 hover:to-purple-700 
      text-white shadow-lg shadow-blue-500/25
      focus:ring-blue-500/50
    `,
    secondary: `
      bg-gradient-to-r from-gray-600 to-gray-700 
      hover:from-gray-700 hover:to-gray-800 
      text-white shadow-lg shadow-gray-500/25
      focus:ring-gray-500/50
    `,
    success: `
      bg-gradient-to-r from-green-500 to-emerald-600 
      hover:from-green-600 hover:to-emerald-700 
      text-white shadow-lg shadow-green-500/25
      focus:ring-green-500/50
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-pink-600 
      hover:from-red-600 hover:to-pink-700 
      text-white shadow-lg shadow-red-500/25
      focus:ring-red-500/50
    `,
    ghost: `
      bg-transparent border border-gray-300 
      hover:bg-gray-50 text-gray-700
      focus:ring-gray-500/50
    `,
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `.trim();

  return (
    <button 
      className={classes} 
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      <span>{children}</span>
    </button>
  );
};

export default Button;
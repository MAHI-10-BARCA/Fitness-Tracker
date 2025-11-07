import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  gradient = false,
  ...props 
}) => {
  const baseClasses = `
    rounded-2xl border border-gray-200/60
    backdrop-blur-sm transition-all duration-300
    ${gradient 
      ? 'bg-gradient-to-br from-white/80 to-gray-50/80' 
      : 'bg-white/80'
    }
    ${hover 
      ? 'hover:shadow-2xl hover:scale-105 hover:border-gray-300/60' 
      : 'shadow-xl shadow-gray-200/40'
    }
  `;

  return (
    <div 
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => (
  <div className={`p-6 border-b border-gray-200/40 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

const CardFooter = ({ children, className = '' }) => (
  <div className={`p-6 border-t border-gray-200/40 ${className}`}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
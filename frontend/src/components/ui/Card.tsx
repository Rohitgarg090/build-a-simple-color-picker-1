import React, { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: string; // e.g., "p-4", "px-6 py-4"
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'p-4', // Default padding
  onClick,
  ...rest
}) => {
  const clickableClasses = onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : '';

  return (
    <div
      className={`
        bg-white
        border border-gray-300
        rounded-lg
        shadow-sm
        ${padding}
        ${clickableClasses}
        ${className || ''}
      `}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  );
};
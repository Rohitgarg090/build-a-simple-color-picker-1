import React from 'react';

interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', children, className }) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';

  const variantStyles = {
    success: 'bg-[#22c55e] text-white',
    warning: 'bg-[#f59e0b] text-white',
    error: 'bg-[#ef4444] text-white',
    info: 'bg-[#06B6D4] text-white',
    default: 'bg-[#FFFFFF] text-[#1F2937] border border-[#D1D5DB]',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className || ''}`}>
      {children}
    </span>
  );
};
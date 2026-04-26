import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children: React.ReactNode;
  className?: string;
  type?: HTMLButtonElement['type'];
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
}) => {
  return (
    <button>
      {/* Button content will go here */}
    </button>
  );
};
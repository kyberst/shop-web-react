import React from 'react';
import { ButtonProps } from './button.types';

/**
 * Presentation component for the Button atom
 */
export const ButtonView: React.FC<ButtonProps> = ({ children, className = '', ...props }) => {
  return (
    <button
      className={`px-5 py-2.5 rounded-xl font-bold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

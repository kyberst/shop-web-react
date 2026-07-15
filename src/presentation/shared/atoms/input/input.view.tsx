import React from 'react';
import { InputProps } from './input.types';

/**
 * Presentation component for the Input atom
 */
export const InputView: React.FC<InputProps> = ({ className = '', ...props }) => {
  return (
    <input
      className={`w-full px-4 py-2.5 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-[#FF6A00] focus:ring-0 outline-none transition-all font-medium placeholder:font-normal placeholder:text-gray-400 ${className}`}
      {...props}
    />
  );
};

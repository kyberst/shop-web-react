import React from 'react';
import { InputView } from './input.view';
import { InputProps } from './input.types';

/**
 * Controller for the Input atom
 */
export const Input: React.FC<InputProps> = (props) => {
  return <InputView {...props} />;
};

export default Input;
export * from './input.types';

import React from 'react';
import { ButtonView } from './button.view';
import { ButtonProps } from './button.types';

/**
 * Controller for the Button atom
 */
export const Button: React.FC<ButtonProps> = (props) => {
  return <ButtonView {...props} />;
};

export default Button;
export * from './button.types';

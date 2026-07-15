import React from 'react';
import { useRegisterForm } from './register-form.hook';
import { RegisterFormView } from './register-form.view';

/**
 * Controller/Orchestrator for the RegisterForm component
 */
export const RegisterForm = () => {
  const hookProps = useRegisterForm();

  return <RegisterFormView {...hookProps} />;
};

export default RegisterForm;

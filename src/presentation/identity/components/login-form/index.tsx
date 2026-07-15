import React from 'react';
import { useLoginForm } from './login-form.hook';
import { LoginFormView } from './login-form.view';

/**
 * Controller/Orchestrator for the LoginForm component
 */
export const LoginForm = () => {
  const hookProps = useLoginForm();

  return <LoginFormView {...hookProps} />;
};

export default LoginForm;

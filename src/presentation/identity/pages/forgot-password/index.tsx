import React from 'react';
import { useForgotPassword } from './forgot-password.hook';
import { ForgotPasswordView } from './forgot-password.view';

/**
 * Controller for the ForgotPassword page
 */
export const ForgotPasswordPage: React.FC = () => {
  const logic = useForgotPassword();
  return <ForgotPasswordView {...logic} />;
};

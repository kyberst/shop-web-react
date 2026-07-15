import React from 'react';
import { useForgotPasswordForm } from './forgot-password-form.hook';
import { ForgotPasswordFormView } from './forgot-password-form.view';

/**
 * Controller/Orchestrator for the ForgotPasswordForm component
 */
export const ForgotPasswordForm = () => {
  const hookProps = useForgotPasswordForm();

  return <ForgotPasswordFormView {...hookProps} />;
};

export default ForgotPasswordForm;

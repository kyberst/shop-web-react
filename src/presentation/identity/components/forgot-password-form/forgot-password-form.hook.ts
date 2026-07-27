import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Logic hook for the ForgotPasswordForm component
 */
export const useForgotPasswordForm = () => {
  const { auth, shared } = useDependencies();
  const { forgotPasswordUseCase } = auth;
  const { toastStore } = shared;
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const { addToast } = toastStore.useActions();
  const { t } = useTranslation();

  const handleSendCode = async () => {
    setIsSubmitting(true);
    try {
      await forgotPasswordUseCase.execute(email);
      addToast(t('auth.forgot.verificationSent'), 'success');
      setStep(2);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      addToast(errorObj.message || t('auth.forgot.sendCodeFailed'), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyCode = () => {
    addToast(t('auth.forgot.codeVerified'), 'success');
    setStep(3);
  };

  const handleUpdatePassword = async (newPassword: string) => {
    setIsSubmitting(true);
    try {
      await forgotPasswordUseCase.execute(email, newPassword);
      setSuccessMessage(t('auth.forgot.resetSuccess'));
      addToast(t('auth.forgot.updateSuccess'), 'success');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      addToast(errorObj.message || t('auth.forgot.updateFailed'), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepNames = [t('auth.forgotSteps.request'), t('auth.forgotSteps.verify'), t('auth.forgotSteps.newPassword')];

  return {
    step,
    setStep,
    email,
    setEmail,
    isSubmitting,
    successMessage,
    handleSendCode,
    handleVerifyCode,
    handleUpdatePassword,
    stepNames,
    t,
  };
};

import React from 'react';
import { StepIndicator } from '../step-indicator.component';
import { ForgotStep1 } from './steps/ForgotStep1';
import { ForgotStep2 } from './steps/ForgotStep2';
import { ForgotStep3 } from './steps/ForgotStep3';
import { useForgotPasswordForm } from './forgot-password-form.hook';

/**
 * Presentation component for the forgot password form
 */
export const ForgotPasswordForm = () => {
  const {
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
  } = useForgotPasswordForm();

  if (successMessage) {
    return (
      <div className="text-center font-sans space-y-4">
        <div className="text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-sm font-semibold">
          {successMessage}
        </div>
        <p className="text-xs text-gray-400">{t('auth.forgot.backToSignInPrompt')}</p>
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <StepIndicator currentStep={step} totalSteps={3} stepNames={stepNames} />

      <div className="mt-4 transition-all duration-300">
        {step === 1 && (
          <ForgotStep1
            email={email}
            setEmail={setEmail}
            onNext={handleSendCode}
            isSubmitting={isSubmitting}
          />
        )}

        {step === 2 && (
          <ForgotStep2
            email={email}
            onNext={handleVerifyCode}
            onBack={() => setStep(1)}
          />
        )}

        {step === 3 && (
          <ForgotStep3
            email={email}
            onBack={() => setStep(2)}
            onSubmit={handleUpdatePassword}
            isSubmitting={isSubmitting}
            t={t}
          />
        )}
      </div>
    </div>
  );
};

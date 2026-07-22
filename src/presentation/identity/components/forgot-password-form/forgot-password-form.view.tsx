import React from 'react';
import { StepIndicator } from '@/presentation/identity/components/step-indicator.component';
import { ForgotStep1 } from './steps/ForgotStep1';
import { ForgotStep2 } from './steps/ForgotStep2';
import { ForgotStep3 } from './steps/ForgotStep3';
import { ForgotPasswordFormProps } from './forgot-password-form.types';

/**
 * Pure presentation component for the forgot password form
 */
export const ForgotPasswordFormView: React.FC<ForgotPasswordFormProps> = ({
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
}) => {
  if (successMessage) {
    return (
      <div className="text-center font-sans space-y-4" id="forgot-password-success-container">
        <div className="text-emerald-800 bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-sm font-semibold" id="forgot-password-success-message">
          {successMessage}
        </div>
        <p className="text-xs text-gray-400" id="forgot-password-back-link-text">{t('auth.forgot.backToSignInPrompt')}</p>
      </div>
    );
  }

  return (
    <div className="w-full font-sans" id="forgot-password-form-container">
      <StepIndicator currentStep={step} totalSteps={3} stepNames={stepNames} />

      <div className="mt-4 transition-all duration-300" id="forgot-password-steps-container">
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

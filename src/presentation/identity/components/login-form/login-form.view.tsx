import React from 'react';
import { StepIndicator } from '@/presentation/identity/components/step-indicator.component';
import { LoginStep1 } from './steps/LoginStep1';
import { LoginStep2 } from './steps/LoginStep2';
import { LoginFormProps } from './login-form.types';

/**
 * Pure presentation component for the login form
 */
export const LoginFormView: React.FC<LoginFormProps> = ({
  step,
  email,
  setEmail,
  password,
  setPassword,
  isSubmitting,
  errors,
  handleNext,
  handleBack,
  onSubmit,
  stepNames,
}) => {
  return (
    <div className="w-full font-sans flex flex-col gap-6" id="login-form-container">
      <div>
        <StepIndicator currentStep={step} totalSteps={2} stepNames={stepNames} />
        <div className="mt-4 transition-all duration-300" id="login-steps-container">
          {step === 1 ? (
            <LoginStep1 email={email} setEmail={setEmail} onNext={handleNext} errors={errors} />
          ) : (
            <LoginStep2
              email={email}
              password={password}
              setPassword={setPassword}
              onSubmit={onSubmit}
              onBack={handleBack}
              isSubmitting={isSubmitting}
              errors={errors}
            />
          )}
        </div>
      </div>
    </div>
  );
};

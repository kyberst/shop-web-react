import React from 'react';
import { StepIndicator } from '../step-indicator.component';
import { LoginStep1 } from './steps/LoginStep1';
import { LoginStep2 } from './steps/LoginStep2';
import { useLoginForm } from './login-form.hook';

/**
 * Presentation component for the login form
 */
export const LoginForm = () => {
  const {
    step,
    email,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    handleNext,
    handleBack,
    onSubmit,
    stepNames,
  } = useLoginForm();

  return (
    <div className="w-full font-sans flex flex-col gap-6">
      <div>
        <StepIndicator currentStep={step} totalSteps={2} stepNames={stepNames} />
        <div className="mt-4 transition-all duration-300">
          {step === 1 ? (
            <LoginStep1 email={email} setEmail={setEmail} onNext={handleNext} />
          ) : (
            <LoginStep2
              email={email}
              password={password}
              setPassword={setPassword}
              onSubmit={onSubmit}
              onBack={handleBack}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </div>
  );
};

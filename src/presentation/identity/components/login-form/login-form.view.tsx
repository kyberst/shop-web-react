import React from 'react';
import { FormProvider } from 'react-hook-form';
import { StepIndicator } from '@/presentation/identity/components/step-indicator.component';
import { LoginStep1 } from './steps/LoginStep1';
import { LoginStep2 } from './steps/LoginStep2';
import { LoginFormProps } from './login-form.types';

/**
 * Pure presentation component for the login form
 */
export const LoginFormView: React.FC<LoginFormProps> = ({
  step,
  form,
  isSubmitting,
  handleNext,
  handleBack,
  onSubmit,
  stepNames,
  t,
}) => {
  return (
    <FormProvider {...form}>
      <div className="w-full font-sans flex flex-col gap-6" id="login-form-container">
        <div>
          <StepIndicator currentStep={step} totalSteps={2} stepNames={stepNames} />
          <div className="mt-4 transition-all duration-300" id="login-steps-container">
            {step === 1 ? (
              <LoginStep1 onNext={handleNext} t={t} />
            ) : (
              <LoginStep2
                onSubmit={onSubmit}
                onBack={handleBack}
                isSubmitting={isSubmitting}
                t={t}
              />
            )}
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

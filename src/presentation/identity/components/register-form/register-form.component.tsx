import React from 'react';
import { useRegisterForm } from './register-form.hook';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { StepIndicator } from '../step-indicator.component';
import { RegisterStep1 } from './steps/RegisterStep1';
import { RegisterStep2 } from './steps/RegisterStep2';
import { RegisterStep3 } from './steps/RegisterStep3';

export const RegisterForm: React.FC = () => {
  const { t } = useTranslation();
  const {
    step,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    passwordAnalysis,
    isSubmitting,
    handleNext,
    handleBack,
    handleRegisterSubmit,
  } = useRegisterForm();

  const stepNames = [
    t('auth.steps.identify', { defaultValue: 'Identify' }),
    t('auth.steps.security', { defaultValue: 'Security' }),
    t('auth.steps.consent', { defaultValue: 'Consent' }),
  ];

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 font-sans">
      <StepIndicator currentStep={step} totalSteps={3} stepNames={stepNames} />

      <div className="mt-6 transition-all duration-300">
        {step === 1 && (
          <RegisterStep1
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            onNext={handleNext}
            t={t}
          />
        )}
        {step === 2 && (
          <RegisterStep2
            password={password}
            setPassword={setPassword}
            passwordAnalysis={passwordAnalysis}
            onNext={handleNext}
            onBack={handleBack}
            t={t}
          />
        )}
        {step === 3 && (
          <RegisterStep3
            onBack={handleBack}
            onSubmit={handleRegisterSubmit}
            isSubmitting={isSubmitting}
            t={t}
          />
        )}
      </div>

      <p className="mt-6 text-center text-xs text-gray-650 font-medium">
        {t('auth.register.alreadyHaveAccount', { defaultValue: 'Already have an account? ' })}{' '}
        <Link to="/login" className="text-[#FF6A00] hover:text-[#E65F00] font-bold">
          {t('auth.register.signInLink', { defaultValue: 'Sign In' })}
        </Link>
      </p>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { ValidatorService } from '@/shared/validation/validator.service';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useRegisterForm = () => {
  const { useAuthStore, useToastStore, registerUseCase } = useDependencies();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setAuth = useAuthStore((s: any) => s.setAuth);
  const addToast = useToastStore((s: any) => s.addToast);
  const { handleError } = useError();
  const { t } = useTranslation();

  const passwordAnalysis = useMemo(() => {
    return ValidatorService.checkPasswordStrength(password, email);
  }, [password, email]);

  const handleNext = () => {
    setErrors({});
    setStep((prev) => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleRegisterSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});
    try {
      if (!passwordAnalysis.isValid) {
        setErrors((prev) => ({ ...prev, password: t('auth.messages.invalidPassword') }));
        return;
      }

      // Execute Use Case
      const user = await registerUseCase.execute(email, password, name);
      
      setAuth(user, user.token || '');
      addToast(t('auth.messages.AUTH_SUCCESS_REGISTER'), 'success');
    } catch (err: any) {
      if (err.code === 'VALIDATION_ERROR' && err.errorDetails) {
        const newErrors: Record<string, string> = {};
        err.errorDetails.forEach((detail: any) => {
          const field = detail.instancePath.replace('/', '') || detail.params?.missingProperty || 'form';
          const messageKey = `auth.register.errors.${field}.${detail.keyword}`;
          const translated = t(messageKey, { defaultValue: '' });
          newErrors[field] = translated || detail.message || 'Invalid value';
        });
        setErrors(newErrors);
        
        // Auto-navigate to first step with errors
        if (newErrors.name) setStep(1);
        else if (newErrors.email) setStep(2);
        else if (newErrors.password) setStep(3);
        
      } else {
        const errorObj = err instanceof Error ? err : new Error(String(err));
        handleError(errorObj, 'Registration');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    setStep,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    passwordAnalysis,
    isSubmitting,
    errors,
    handleNext,
    handleBack,
    handleRegisterSubmit,
    t,
  };
};

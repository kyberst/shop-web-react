import { ErrorObject } from 'ajv';
import { ValidatorService } from '@/shared/validation/validator.service';
import { formatValidationErrors } from '@/shared/validation/error-parser';
import { loginSchema } from '@/application/validation/schemas/login.schema';
import { LoginRequestDto } from '@/application/dtos/request/auth/login.request.dto';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';

/**
 * Logic hook for the LoginForm component
 */
export const useLoginForm = () => {
  const { auth, shared } = useDependencies();
  const { useAuthStore, loginUseCase } = auth;
  const { useToastStore } = shared;
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { setAuth } = useAuthStore();
  const { addToast } = useToastStore();
  const { handleError } = useError();
  const { t } = useTranslation();

  const handleNext = () => {
    setErrors({});
    setStep(2);
  };

  const handleBack = () => {
    setErrors({});
    setStep(1);
    setPassword('');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    try {
      ValidatorService.validate<LoginRequestDto>(loginSchema, { email, password });
      // Execute Use Case (Clean Architecture)
      const user = await loginUseCase.execute(email, password);
      
      setAuth(user, user.token || '');
      addToast(t('auth.messages.AUTH_SUCCESS_LOGIN'), 'success');
    } catch (err) {
      if (typeof err === 'object' && err !== null && 'code' in err && err.code === 'VALIDATION_ERROR' && 'errorDetails' in err && Array.isArray(err.errorDetails)) {
        const newErrors = formatValidationErrors(err.errorDetails as ErrorObject[], t, 'auth.login.errors');
        setErrors(newErrors);
        if (newErrors.email && !newErrors.password) {
           setStep(1);
        }
      } else {
        const errorObj = err instanceof Error ? err : new Error(String(err));
        handleError(errorObj, 'Login');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepNames = [t('auth.steps.identify'), t('auth.steps.authenticate')];

  return {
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
    t,
  };
};

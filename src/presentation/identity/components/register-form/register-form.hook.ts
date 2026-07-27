import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { ValidatorService } from '@/shared/validation/validator.service';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

const registerSchema = z.object({
  name: z.string().min(2, 'auth.register.errors.name.minLength'),
  email: z.string().min(1, 'auth.register.errors.email.required').email('auth.register.errors.email.format'),
  password: z.string().min(8, 'auth.register.errors.password.minLength'),
  agreed: z.boolean().refine(val => val === true, {
    message: 'auth.register.errors.agreed.required'
  }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const useRegisterForm = () => {
  const { auth, shared } = useDependencies();
  const { authStore, registerUseCase } = auth;
  const { toastStore } = shared;
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      agreed: false,
    },
    mode: 'onChange',
  });

  const { setUser, setToken } = authStore.useActions();
  const { addToast } = toastStore.useActions();
  const { handleError } = useError();
  const { t } = useTranslation();

  const password = form.watch('password');
  const email = form.watch('email');

  const passwordAnalysis = useMemo(() => {
    return ValidatorService.checkPasswordStrength(password, email);
  }, [password, email]);

  const handleNext = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await form.trigger(['name', 'email']);
    } else if (step === 2) {
      isValid = await form.trigger('password');
      if (!passwordAnalysis.isValid) {
        form.setError('password', { message: t('auth.messages.invalidPassword') });
        isValid = false;
      }
    }
    
    if (isValid) {
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleRegisterSubmit = async () => {
    const isValid = await form.trigger();
    if (!isValid || !passwordAnalysis.isValid) return;

    setIsSubmitting(true);
    try {
      const data = form.getValues();
      const user = await registerUseCase.execute(data.email, data.password, data.name);
      
      setUser(user);
      setToken(user.token || '');
      addToast(t('auth.messages.AUTH_SUCCESS_REGISTER'), 'success');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      if (errorObj.message.toLowerCase().includes('email') || errorObj.message.toLowerCase().includes('user')) {
        form.setError('email', { message: errorObj.message });
        setStep(1);
      } else {
        handleError(errorObj, 'Registration');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    setStep,
    form,
    passwordAnalysis,
    isSubmitting,
    handleNext,
    handleBack,
    handleRegisterSubmit,
    t,
  };
};

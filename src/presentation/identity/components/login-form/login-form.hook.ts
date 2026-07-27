import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';

const loginSchema = z.object({
  email: z.string().min(1, 'auth.login.errors.email.required').email('auth.login.errors.email.format'),
  password: z.string().min(1, 'auth.login.errors.password.required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Logic hook for the LoginForm component
 */
export const useLoginForm = () => {
  const { auth, shared } = useDependencies();
  const { authStore, loginUseCase } = auth;
  const { toastStore } = shared;
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onSubmit',
  });

  const { setUser, setToken } = authStore.useActions();
  const { addToast } = toastStore.useActions();
  const { handleError } = useError();
  const { t } = useTranslation();

  const handleNext = async () => {
    const isEmailValid = await form.trigger('email');
    if (isEmailValid) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
    form.setValue('password', '');
    form.clearErrors('password');
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    try {
      const user = await loginUseCase.execute(data.email, data.password);
      setUser(user);
      setToken(user.token || '');
      addToast(t('auth.messages.AUTH_SUCCESS_LOGIN'), 'success');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      // In case of error (e.g. invalid credentials)
      if (errorObj.message.toLowerCase().includes('password') || errorObj.message.toLowerCase().includes('credential') || errorObj.message.toLowerCase().includes('user')) {
        form.setError('password', { message: t('auth.login.errors.password.invalid') || errorObj.message });
      } else {
        handleError(errorObj, 'Login');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepNames = [t('auth.steps.identify'), t('auth.steps.authenticate')];

  return {
    step,
    form,
    isSubmitting,
    handleNext,
    handleBack,
    onSubmit: form.handleSubmit(onSubmit),
    stepNames,
    t,
  };
};

import { UseFormReturn } from 'react-hook-form';
import { RegisterFormData } from './register-form.hook';
import { TFunction } from 'i18next';
import { PasswordStrengthResult } from '@/shared/validation/password-strength';

export interface RegisterFormProps {
  step: number;
  form: UseFormReturn<RegisterFormData>;
  passwordAnalysis: PasswordStrengthResult;
  isSubmitting: boolean;
  handleNext: () => void;
  handleBack: () => void;
  handleRegisterSubmit: () => void;
  t: TFunction;
}

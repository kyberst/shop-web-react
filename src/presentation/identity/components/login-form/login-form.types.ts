import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { LoginFormData } from './login-form.hook';
import { TFunction } from 'i18next';

export interface LoginFormProps {
  step: number;
  form: UseFormReturn<LoginFormData>;
  isSubmitting: boolean;
  handleNext: () => void;
  handleBack: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  stepNames: string[];
  t: TFunction;
}

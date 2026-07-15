import React from 'react';

export interface ForgotPasswordFormProps {
  step: number;
  setStep: (step: number) => void;
  email: string;
  setEmail: (email: string) => void;
  isSubmitting: boolean;
  successMessage: string | null;
  handleSendCode: (e: React.FormEvent) => void;
  handleVerifyCode: (code: string) => void;
  handleUpdatePassword: (password: string) => void;
  stepNames: string[];
  t: (key: string) => string;
}

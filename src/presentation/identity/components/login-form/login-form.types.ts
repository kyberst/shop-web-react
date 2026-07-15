import React from 'react';

export interface LoginFormProps {
  step: number;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  isSubmitting: boolean;
  errors: Record<string, string>;
  handleNext: () => void;
  handleBack: () => void;
  onSubmit: (e: React.FormEvent) => void;
  stepNames: string[];
}

import React from 'react';

export interface RegisterFormProps {
  step: number;
  name: string;
  setName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  passwordAnalysis: any;
  isSubmitting: boolean;
  errors: Record<string, string>;
  handleNext: () => void;
  handleBack: () => void;
  handleRegisterSubmit: (e: React.FormEvent) => void;
  t: (key: string, options?: any) => string;
}

import React from 'react';

export interface LoginStep2Props {
  email: string;
  password: string;
  setPassword: (password: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
  isSubmitting: boolean;
  errors?: Record<string, string>;
}

import React from 'react';

export interface ForgotStep1Props {
  email: string;
  setEmail: (email: string) => void;
  onNext: (e: React.FormEvent) => void;
  isSubmitting: boolean;
}

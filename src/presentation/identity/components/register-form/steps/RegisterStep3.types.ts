import React from 'react';

export interface RegisterStep3Props {
  onBack: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  errors?: Record<string, string>;
}

export interface ForgotStep3Props {
  email: string;
  onBack: () => void;
  onSubmit: (newPassword: string) => void;
  isSubmitting: boolean;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}

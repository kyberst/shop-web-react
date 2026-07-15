export interface PasswordStrengthCardProps {
  password: string;
  passwordAnalysis: {
    score: number;
    status: 'weak' | 'medium' | 'strong' | 'very-strong';
    isValid: boolean;
    errors: string[];
  };
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}

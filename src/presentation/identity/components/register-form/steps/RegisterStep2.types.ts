export interface RegisterStep2Props {
  password: string;
  setPassword: (v: string) => void;
  passwordAnalysis: {
    score: number;
    status: 'weak' | 'medium' | 'strong' | 'very-strong';
    isValid: boolean;
    errors: string[];
  };
  onNext: () => void;
  onBack: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  errors?: Record<string, string>;
}

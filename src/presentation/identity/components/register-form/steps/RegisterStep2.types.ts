import { TFunction } from 'i18next';
import { PasswordStrengthResult } from '@/shared/validation/password-strength';

export interface RegisterStep2Props {
  passwordAnalysis: PasswordStrengthResult;
  onNext: () => void;
  onBack: () => void;
  t: TFunction;
}

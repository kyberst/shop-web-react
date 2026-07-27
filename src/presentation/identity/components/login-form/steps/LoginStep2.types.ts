import { TFunction } from 'i18next';

export interface LoginStep2Props {
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onBack: () => void;
  isSubmitting: boolean;
  t: TFunction;
}

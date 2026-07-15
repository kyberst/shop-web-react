export interface ForgotStep2Props {
  email: string;
  onNext: (code: string) => void;
  onBack: () => void;
}
